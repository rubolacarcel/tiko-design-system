// Guardarraíles automáticos. Ejecuta: npm run check
// Falla (código 1) si algo rompe las reglas de AGENTS.md. Lo ejecuta también la CI en cada PR.
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { ROOT, loadTokens, validateTokens, resolve, contrast, componentVar } from "./lib/tokens.mjs";
import { CODE_RULES } from "./lib/system.mjs";
import { findLooseText, validateScreen } from "./lib/screen-check.mjs";

const errors = [];
const fail = (area, msg) => errors.push(`[${area}] ${msg}`);
const read = (p) => readFileSync(join(ROOT, p), "utf8");
const walk = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

// 1. Tokens: formato, capas, referencias y descripciones.
const set = loadTokens();
for (const e of validateTokens(set)) fail("tokens", e);

// 2. Contraste WCAG 2.2 AA en modo claro y oscuro.
const darkByPath = new Map(set.dark.map((d) => [d.path, d]));
const colorIn = (path, mode) => {
  const t = set.byPath.get(path);
  if (!t) return null;
  const v = mode === "dark" && darkByPath.has(path) ? darkByPath.get(path).value : t.value;
  return resolve(v, set.byPath);
};
const { pairs } = JSON.parse(read("quality/contrast-pairs.json"));
for (const mode of ["light", "dark"]) {
  for (const { fg, bg, min } of pairs) {
    const a = colorIn(fg, mode), b = colorIn(bg, mode);
    if (!a || !b) { fail("contraste", `par con token inexistente: ${fg} / ${bg}`); continue; }
    const ratio = contrast(a, b);
    if (ratio < min) fail("contraste", `${mode}: ${fg} sobre ${bg} = ${ratio.toFixed(2)}:1 (mínimo ${min}:1)`);
  }
}

// 3. Contratos: uno por componente, completos y coherentes con el código y los tokens.
const schema = JSON.parse(read("contracts/_schema.json"));
const STATUS = schema.properties.status.enum;
const componentDirs = readdirSync(join(ROOT, "src/components")).filter((d) => statSync(join(ROOT, "src/components", d)).isDirectory());
const contractIds = readdirSync(join(ROOT, "contracts")).filter((f) => f.endsWith(".json") && !f.startsWith("_")).map((f) => f.replace(".json", ""));
const componentTokenFiles = readdirSync(join(ROOT, "tokens/component")).map((f) => f.replace(".json", ""));

for (const dir of componentDirs) if (!contractIds.includes(dir)) fail("contratos", `src/components/${dir} no tiene contracts/${dir}.json`);

for (const id of contractIds) {
  const where = `contracts/${id}.json`;
  const c = JSON.parse(read(where));
  for (const key of schema.required) if (c[key] === undefined) fail("contratos", `${where}: falta "${key}"`);
  if (c.id !== id) fail("contratos", `${where}: id "${c.id}" no coincide con el nombre del archivo`);
  if (!STATUS.includes(c.status)) fail("contratos", `${where}: status "${c.status}" no válido (${STATUS.join(", ")})`);
  for (const k of ["source", "story"]) if (c[k] && !existsSync(join(ROOT, c[k]))) fail("contratos", `${where}: no existe ${c[k]}`);
  if (!existsSync(join(ROOT, `src/components/${id}/index.ts`))) fail("contratos", `src/components/${id}/index.ts no existe`);
  if (!read("src/index.ts").includes(`./components/${id}"`)) fail("contratos", `src/index.ts no exporta ${id}`);
  if (!componentTokenFiles.includes(id)) fail("contratos", `falta tokens/component/${id}.json`);

  const source = c.source && existsSync(join(ROOT, c.source)) ? read(c.source) : "";
  for (const [prop, def] of Object.entries(c.props ?? {})) {
    if (!def.type || !def.description) fail("contratos", `${where}: la prop "${prop}" necesita type y description`);
    if (!source.includes(prop)) fail("contratos", `${where}: la prop "${prop}" no aparece en ${c.source}`);
    for (const v of def.values ?? []) if (!source.includes(v)) fail("contratos", `${where}: el valor "${v}" de "${prop}" no aparece en ${c.source}`);
  }
  // Los tokens del contrato existen y son de este componente.
  const declared = new Set(c.tokens ?? []);
  for (const t of declared) {
    const tok = set.byPath.get(t);
    if (!tok) fail("contratos", `${where}: el token ${t} no existe`);
    else if (tok.layer !== "component" || !t.startsWith(`${id}.`)) fail("contratos", `${where}: ${t} no es un token de componente de ${id}`);
  }
  for (const s of c.states ?? []) for (const t of s.tokens ?? []) if (!declared.has(t)) fail("contratos", `${where}: el estado "${s.name}" usa ${t}, que no está en "tokens"`);
  // Todas las variables del componente que usa el código están en el contrato.
  for (const m of source.matchAll(new RegExp(`--(${id}-[a-z0-9-]+)`, "g"))) {
    const path = set.tokens.find((t) => t.layer === "component" && componentVar(t.path) === `--${m[1]}`)?.path;
    if (!path) fail("tokens", `${c.source}: usa --${m[1]}, que no es ningún token`);
    else if (!declared.has(path)) fail("contratos", `${where}: el código usa ${path} pero el contrato no lo declara`);
  }
}

// 4. Código: sin valores sueltos ni tokens ajenos.
const codeFiles = walk(join(ROOT, "src")).filter((f) => /\.(tsx?|css)$/.test(f) && !f.includes("/styles/tokens.css") && !f.includes("/foundations/"));
for (const file of codeFiles) {
  const rel = relative(ROOT, file);
  const lines = readFileSync(file, "utf8").split("\n");
  lines.forEach((line, i) => {
    if (/^\s*(\/\/|\*|\/\*)/.test(line)) return; // comentarios
    for (const [re, msg] of CODE_RULES) if (re.test(line)) fail("código", `${rel}:${i + 1} ${msg}\n      ${line.trim()}`);
    if (rel.startsWith("src/components/") && !rel.endsWith(".stories.tsx") && /\bstyle=\{/.test(line)) fail("código", `${rel}:${i + 1} estilo en línea: usa clases con tokens`);
  });
  // Un componente solo usa sus propios tokens de componente.
  const own = rel.match(/^src\/components\/([^/]+)\//)?.[1];
  if (own) {
    const text = lines.join("\n");
    for (const other of componentTokenFiles) {
      if (other !== own && new RegExp(`var\\(--${other}-|\\(--${other}-|--${other}-[a-z]`).test(text)) fail("código", `${rel}: usa tokens de ${other}; cada componente usa solo los suyos`);
    }
  }
}

// 5. Historias: cada componente tiene una historia por valor de su prop principal de variantes.
for (const id of contractIds) {
  const c = JSON.parse(read(`contracts/${id}.json`));
  if (!c.story || !existsSync(join(ROOT, c.story))) continue;
  const story = read(c.story);
  if (!/export default meta/.test(story)) fail("historias", `${c.story}: falta export default meta`);
  if (!new RegExp(`title: "Componentes/${c.name}"`).test(story)) fail("historias", `${c.story}: el título debe ser "Componentes/${c.name}"`);
}

// 6. Pantallas: solo componentes stable y utilidades semánticas, sin inventar nada (misma validación que el MCP).
const screensDir = join(ROOT, "src/screens");
const screenFiles = existsSync(screensDir) ? walk(screensDir).filter((f) => f.endsWith(".tsx") && !f.endsWith(".stories.tsx")) : [];
for (const file of screenFiles) {
  for (const p of validateScreen(readFileSync(file, "utf8"))) fail("pantallas", `${relative(ROOT, file)}:${p.line} ${p.message}\n      ${p.code}`);
}

// 7. Flujos: sin textos sueltos. Todo texto va en su textos.ts, en español y en inglés (ADR 0008).
const flowsDir = join(ROOT, "src/flows");
const flowFiles = existsSync(flowsDir) ? walk(flowsDir).filter((f) => f.endsWith(".tsx") && !f.endsWith(".stories.tsx")) : [];
for (const file of flowFiles) {
  for (const p of findLooseText(readFileSync(file, "utf8"))) fail("flujos", `${relative(ROOT, file)}:${p.line} ${p.message}\n      ${p.code}`);
}

if (errors.length) {
  console.error(`✗ ${errors.length} problema(s):\n\n${errors.join("\n")}\n`);
  process.exit(1);
}
console.log(`✓ Todo en orden: tokens, contraste (${pairs.length} pares × 2 modos), ${contractIds.length} contratos, código, ${screenFiles.length} pantallas y ${flowFiles.length} flujo(s) sin textos sueltos.`);
