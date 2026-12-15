// Validación de pantallas: comprueba que una pantalla usa solo el sistema y no inventa nada.
// La usan el servidor MCP (herramienta validar_pantalla) y scripts/check.mjs (carpeta src/screens/).
import { CODE_RULES, exportIndex, i18nExports, loadContracts, semanticNames } from "./system.mjs";

/** Importaciones permitidas en una pantalla. El sistema se importa solo desde su punto de entrada. */
const SYSTEM_IMPORT = /^(?:\.\.\/)+index$|^(?:\.\.\/)+$|^@\/index$/;
const ALLOWED_IMPORTS = [/^react$/, /^lucide-react$/, /^\.\//];

// Utilidades de Tailwind que dependen de un token. Su sufijo tiene que ser un token semántico o una palabra clave.
const TOKEN_PREFIXES = [
  "bg", "text", "border", "border-t", "border-b", "border-l", "border-r", "border-x", "border-y", "divide", "ring", "outline",
  "fill", "stroke", "placeholder", "caret", "accent", "decoration",
  "p", "px", "py", "pt", "pb", "pl", "pr", "ps", "pe", "m", "mx", "my", "mt", "mb", "ml", "mr", "ms", "me",
  "gap", "gap-x", "gap-y", "space-x", "space-y", "w", "h", "size", "min-w", "min-h", "max-w", "max-h",
  "top", "left", "right", "bottom", "inset", "inset-x", "inset-y", "basis",
  "rounded", "rounded-t", "rounded-b", "rounded-l", "rounded-r", "rounded-tl", "rounded-tr", "rounded-bl", "rounded-br",
  "shadow", "font", "leading", "tracking", "backdrop-blur", "blur", "opacity", "duration", "ease",
].sort((a, b) => b.length - a.length);

// Palabras clave de Tailwind que no son valores de diseño (alineación, tamaños relativos, etc.).
const KEYWORDS = new Set([
  "full", "auto", "screen", "fit", "min", "max", "none", "px", "0", "transparent", "current", "inherit",
  "center", "left", "right", "justify", "start", "end", "wrap", "nowrap", "balance", "pretty", "ellipsis", "clip",
  "solid", "dashed", "dotted", "hidden", "dvh", "svh", "lvh", "safe", "safe-top", "safe-bottom", "1/2", "1/3", "2/3",
  "2", "1", "offset-2", "x", "y", "t", "b", "l", "r",
]);

// En un componente del sistema solo se permiten clases de colocación (márgenes, ancho, flex). Su aspecto va por props.
const VISUAL_ON_COMPONENT = /^(?:bg|text|border|rounded|shadow|font|leading|tracking|ring|outline|opacity|p|px|py|pt|pb|pl|pr|h|size)-/;

const RAW_CONTROLS = [
  [/<button\b/, "botón HTML a mano: usa Button (o el control del sistema que corresponda)"],
  [/<input\b/, "campo HTML a mano: usa TextField, SearchField, Checkbox o Switch"],
  [/<(?:select|textarea|dialog)\b/, "control HTML a mano: el sistema no lo tiene; pide el componente con pedir_componente"],
  [/role="(?:button|dialog|alertdialog|switch|checkbox|tab|tablist)"/, "rol de control a mano: usa el componente del sistema"],
  [/<(?:div|span|li|p|img)\b[^>]*\bonClick=/, "elemento no interactivo con onClick: usa Button o un ListItem con acción"],
  [/\bstyle=\{/, "estilo en línea: usa utilidades con tokens semánticos"],
  [/var\(--|\b[\w-]+-\((?:[\w]+:)?--/, "variable CSS a mano: una pantalla no usa tokens de componente ni variables; usa utilidades semánticas"],
];

// Props que llevan texto para la persona. Su valor sale del diccionario de textos, nunca escrito tal cual (ADR 0008).
const TEXT_PROPS = "title|label|message|description|placeholder|subtitle|header|footer|backLabel|hint|error|sheetTitle|cancelLabel|alt|aria-label";
const LOOSE_TEXT = [
  [new RegExp(`(?:^|[\\s{(,])(?:${TEXT_PROPS}|value)="([^"]*\\p{L}[^"]*)"`, "u"), "prop"],
  [new RegExp(`(?:^|[\\s{(,])(?:${TEXT_PROPS}):\\s*["'\`]([^"'\`]*\\p{L}[^"'\`]*)["'\`]`, "u"), "prop"],
  [/(?<![=-])>([^<>{}=]*\p{L}[^<>{}=]*)[<{]/u, "jsx"],
  [new RegExp(`(?:${TEXT_PROPS})=\\{\`([^\`]*)\`\\}`, "u"), "plantilla"],
  [/[?:]\s*"([^"]*)"/u, "ternario"],
  [/^\s*([\p{L}¿¡][^<>{}()=;:"'`]*)$/u, "linea"],
];

/**
 * Textos escritos tal cual en el código (en JSX o en props de texto). En una pantalla o un flujo, todo texto
 * para la persona va en su diccionario (textos.ts) para que exista en español y en inglés.
 * Devuelve [{ line, message, code }].
 */
export function findLooseText(source) {
  const problems = [];
  // Las importaciones (también las de varias líneas) no son texto: se vacían conservando la numeración.
  const lines = source.replace(/^import\b[\s\S]*?from\s*["'][^"']+["'];?/gm, (m) => m.replace(/[^\n]/g, "")).split("\n");
  lines.forEach((line, i) => {
    if (/^\s*(\/\/|\*|\/\*|export\s+(type|interface)\b)/.test(line)) return;
    for (const [re, kind] of LOOSE_TEXT) {
      const m = line.match(re);
      if (!m) continue;
      const texto = m[1].trim();
      // En una plantilla solo cuenta el texto fuera de ${…}; en un ternario, solo lo que parece una frase (no un id: "todos").
      if (kind === "plantilla" && !/\p{L}{2,}/u.test(texto.replace(/\$\{[^}]*\}/g, ""))) continue;
      if (kind === "ternario" && !/^[\p{Lu}¿¡]|\s/u.test(texto)) continue;
      // Una palabra sola en su línea es texto de JSX solo si va justo detrás de una etiqueta (si no, es una prop booleana).
      if (kind === "linea" && !/\s/.test(texto)) {
        const prev = lines.slice(0, i).reverse().find((l) => l.trim());
        if (!prev?.trim().endsWith(">")) continue;
      }
      // Nombres propios de marca sueltos (BrandLogo name="Allianz") no son prop de texto; los signos y números solos tampoco.
      if (!/\p{L}{2,}/u.test(texto)) continue;
      problems.push({ line: i + 1, message: `texto suelto «${texto}»: los textos van en el diccionario textos.ts de la pantalla ({ es, en }) y se leen con useTextos`, code: line.trim() });
      break;
    }
  });
  return problems;
}

const classesIn = (line) => [...line.matchAll(/className=(?:"([^"]*)"|\{`([^`]*)`\}|\{"([^"]*)"\})/g)].flatMap((m) => (m[1] ?? m[2] ?? m[3]).split(/\s+/).filter(Boolean));

const bare = (cls) => cls.split(":").pop().replace(/^!/, "").replace(/^-/, "");

/** Devuelve el problema de una clase suelta, o null si es válida. */
function checkClass(cls, names) {
  const c = bare(cls);
  if (c.includes("/") && !/^(?:w|h|basis|inset|top|left|right|bottom|translate-x|translate-y)-\d+\/\d+$/.test(c)) {
    return `"${cls}": modificador de opacidad o fracción inventado; usa un token semántico tal cual`;
  }
  for (const prefix of TOKEN_PREFIXES) {
    if (c === prefix) return null; // "border", "rounded", "shadow"…
    if (!c.startsWith(prefix + "-")) continue;
    const suffix = c.slice(prefix.length + 1);
    if (KEYWORDS.has(suffix) || names.has(suffix)) return null;
    if (prefix === "text" || prefix === "font") {
      // text-center, font-medium… solo si el valor existe como token o palabra clave.
      if (["center", "left", "right", "justify", "start", "end", "wrap", "nowrap", "balance", "pretty", "ellipsis", "clip"].includes(suffix)) return null;
    }
    return `"${cls}": no corresponde a ningún token semántico (consulta buscar_tokens)`;
  }
  return null;
}

/**
 * Valida el código de una pantalla. Devuelve una lista de problemas { line, message, code }.
 * Lista vacía = la pantalla solo usa el sistema.
 */
export function validateScreen(source) {
  const problems = [];
  const lines = source.split("\n");
  const add = (i, message) => problems.push({ line: i + 1, message, code: lines[i]?.trim() ?? "" });
  const contracts = loadContracts();
  const byExport = exportIndex(contracts);
  const names = semanticNames();
  const systemNames = new Set();
  const i18n = i18nExports();

  // 1. Importaciones: solo el sistema (por su punto de entrada), React e iconos de lucide-react.
  for (const m of source.matchAll(/import\s+(type\s+)?([\s\S]*?)\s+from\s+["']([^"']+)["']/g)) {
    const [, isType, what, from] = m;
    const i = source.slice(0, m.index).split("\n").length - 1;
    if (SYSTEM_IMPORT.test(from)) {
      const named = what.replace(/^[{\s]+|[}\s]+$/g, "").split(",").map((s) => s.trim()).filter(Boolean);
      for (const raw of named) {
        if (isType || raw.startsWith("type ")) continue;
        const name = raw.split(/\s+as\s+/)[0].trim();
        const local = raw.split(/\s+as\s+/).pop().trim();
        if (name === "cn" || i18n.has(name)) continue;
        const c = byExport.get(name);
        if (!c) add(i, `"${name}" no existe en el sistema. No lo inventes: pide el componente con pedir_componente`);
        else if (c.status !== "stable") add(i, `"${name}" pertenece a ${c.name}, que está en "${c.status}". Las pantallas solo usan componentes stable`);
        else systemNames.add(local);
      }
    } else if (/components\//.test(from) || /^radix-ui|^@radix-ui/.test(from)) {
      add(i, `importa "${from}" directamente: los componentes se importan solo desde el punto de entrada del sistema (src/index.ts)`);
    } else if (!ALLOWED_IMPORTS.some((re) => re.test(from))) {
      add(i, `importación no permitida "${from}": una pantalla solo usa el sistema, react y lucide-react`);
    }
  }

  // 2. Línea a línea: valores sueltos, controles a mano y utilidades que no son tokens.
  lines.forEach((line, i) => {
    if (/^\s*(\/\/|\*|\/\*)/.test(line)) return;
    for (const [re, msg] of CODE_RULES) if (re.test(line)) add(i, msg);
    for (const [re, msg] of RAW_CONTROLS) if (re.test(line)) add(i, msg);
    for (const cls of classesIn(line)) {
      const p = checkClass(cls, names);
      if (p) add(i, p);
    }
  });

  // 3. Variantes, no estilos: un componente del sistema no recibe clases de aspecto.
  for (const m of source.matchAll(/<([A-Z]\w*(?:\.\w+)?)\b((?:[^<>]|=>)*?)className=(?:"([^"]*)"|\{`([^`]*)`\})/g)) {
    const tag = m[1].split(".")[0];
    if (!systemNames.has(tag)) continue;
    const i = source.slice(0, m.index).split("\n").length - 1;
    const bad = (m[3] ?? m[4]).split(/\s+/).filter((c) => VISUAL_ON_COMPONENT.test(bare(c)));
    if (bad.length) add(i, `<${m[1]}> recibe clases de aspecto (${bad.join(" ")}): cambia su aspecto con las props del contrato`);
  }

  // 4. Sin textos sueltos: todo texto para la persona sale del diccionario de la pantalla (español e inglés).
  problems.push(...findLooseText(source));

  return problems.sort((a, b) => a.line - b.line);
}
