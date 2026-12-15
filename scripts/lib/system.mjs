// Vista del sistema para quien monta pantallas: componentes, tokens semánticos y reglas de código.
// La usan el servidor MCP (mcp/server.mjs) y los guardarraíles (scripts/check.mjs).
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { ROOT } from "./tokens.mjs";

const readJson = (p) => JSON.parse(readFileSync(join(ROOT, p), "utf8"));

/** Reglas de código sin valores sueltos. Las comparten check.mjs y la validación de pantallas. */
export const CODE_RULES = [
  [/#[0-9a-fA-F]{3,8}\b(?![^"]*\.(?:svg|png))/, "color hexadecimal suelto: usa un token"],
  [/\b(?:rgba?|hsla?|oklch)\(/, "color suelto: usa un token"],
  [/\b[a-z][\w-]*-\[[^\]]+\](?!:)/, "valor arbitrario de Tailwind (clase-[...]): usa un token"],
  [/\b-?(?:p|px|py|pt|pb|pl|pr|ps|pe|m|mx|my|mt|mb|ml|mr|ms|me|gap|gap-x|gap-y|space-x|space-y|w|h|size|min-h|min-w|max-h|max-w|top|left|right|bottom|inset|translate-x|translate-y)-\d/, "espaciado o tamaño numérico: usa un token semántico (p-inset-md, gap-stack-sm…)"],
  [/\b(?:text|bg|border|ring|outline|fill|stroke|from|to|via)-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d+/, "color primitivo de Tailwind: usa un token semántico"],
];

/** Todos los contratos de contracts/, leídos en el momento (sin caché: el estado puede cambiar). */
export function loadContracts() {
  return readdirSync(join(ROOT, "contracts"))
    .filter((f) => f.endsWith(".json") && !f.startsWith("_"))
    .sort()
    .map((f) => readJson(`contracts/${f}`));
}

/** Nombres que exporta cada componente desde src/components/<id>/index.ts (sin los tipos). */
export function exportsOf(id) {
  const file = join(ROOT, `src/components/${id}/index.ts`);
  if (!existsSync(file)) return [];
  const names = [];
  for (const m of readFileSync(file, "utf8").matchAll(/export\s*\{([^}]*)\}/g)) {
    for (const part of m[1].split(",")) {
      const name = part.trim();
      if (name && !name.startsWith("type ")) names.push(name.split(/\s+as\s+/).pop().trim());
    }
  }
  return names;
}

/** Lo que exporta el sistema de idioma (src/i18n): diccionarios de textos y formatos de fecha y precio. Las pantallas lo pueden usar. */
export function i18nExports() {
  const file = join(ROOT, "src/i18n/index.ts");
  if (!existsSync(file)) return new Set();
  const names = new Set();
  for (const m of readFileSync(file, "utf8").matchAll(/export\s*\{([^}]*)\}/g)) {
    for (const part of m[1].split(",")) {
      const name = part.trim();
      if (name && !name.startsWith("type ")) names.add(name.split(/\s+as\s+/).pop().trim());
    }
  }
  return names;
}

/** Mapa nombre exportado → contrato, para saber a qué componente pertenece cada import. */
export function exportIndex(contracts = loadContracts()) {
  const map = new Map();
  for (const c of contracts) for (const name of exportsOf(c.id)) map.set(name, c);
  return map;
}

/** Tokens semánticos (los únicos que puede usar una pantalla), con su utilidad de Tailwind. */
export function semanticTokens() {
  return readJson("src/tokens/tokens.json").filter((t) => t.layer === "semantic");
}

/** Nombres de token que puede llevar una utilidad: "surface-raised", "inset-md", "title-md"… */
export function semanticNames() {
  const names = new Set();
  for (const t of semanticTokens()) {
    names.add(t.cssVar.replace(/^--(color|spacing|radius|text|font|shadow|ease|breakpoint|container|opacity|blur|motion)-/, ""));
  }
  return names;
}
