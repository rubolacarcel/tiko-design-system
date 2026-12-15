// Genera src/styles/tokens.css y src/tokens/tokens.json a partir de tokens/*.json.
// Ejecuta: npm run tokens. No edites los archivos generados a mano.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { ROOT, loadTokens, validateTokens, resolve, toCss, semanticVar, componentVar, tailwindHint } from "./lib/tokens.mjs";

const set = loadTokens();
const errors = validateTokens(set);
if (errors.length) {
  console.error(`✗ Tokens con errores (${errors.length}):\n  - ${errors.join("\n  - ")}`);
  process.exit(1);
}
const { tokens, dark, byPath } = set;
const darkByPath = new Map(dark.map((d) => [d.path, d]));

/** Declaraciones CSS de un token semántico (la tipografía genera varias). */
function semanticDecls(t, value) {
  const v = semanticVar(t.path);
  const r = resolve(value, byPath);
  if (t.type === "typography") {
    return [
      [v, toCss("dimension", r.fontSize)],
      [`${v}--line-height`, toCss("number", r.lineHeight)],
      [`${v}--font-weight`, toCss("fontWeight", r.fontWeight)],
      [`${v}--letter-spacing`, toCss("dimension", r.letterSpacing)],
    ];
  }
  return [[v, toCss(t.type, r)]];
}

const semantic = tokens.filter((t) => t.layer === "semantic");
const component = tokens.filter((t) => t.layer === "component");
const decl = ([k, v]) => `  ${k}: ${v};`;
// --motion-* y --opacity-* no son espacios de nombres de Tailwind: van en :root.
const inTheme = (t) => !t.path.startsWith("motion.duration") && !t.path.startsWith("opacity");

const css = `/* ARCHIVO GENERADO por scripts/build-tokens.mjs a partir de tokens/*.json. No lo edites a mano. */

/* Tema de Tailwind: SOLO tokens semánticos. "--*: initial" borra la paleta y escalas por defecto de
   Tailwind, así que utilidades como bg-blue-500 o p-4 no existen y nadie puede usarlas. */
@theme static {
  --*: initial;
${semantic.filter(inTheme).flatMap((t) => semanticDecls(t, t.value)).map(decl).join("\n")}
}

:root {
${semantic.filter((t) => !inTheme(t)).flatMap((t) => semanticDecls(t, t.value)).map(decl).join("\n")}

  /* Capa 3: tokens de componente. Apuntan a variables semánticas, así heredan el modo oscuro. */
${component.map((t) => decl([componentVar(t.path), refToVar(t.value)])).join("\n")}
}

[data-theme="dark"] {
  color-scheme: dark;
${dark.flatMap((d) => semanticDecls(byPath.get(d.path), d.value)).map(decl).join("\n")}
}
`;

function refToVar(value) {
  const path = value.slice(1, -1);
  return `var(${semanticVar(path)})`;
}

const docs = tokens.map((t) => {
  const d = darkByPath.get(t.path);
  const fmt = (val) => {
    const r = resolve(val, byPath);
    if (t.type === "typography") return `${toCss("dimension", r.fontSize)} / ${r.lineHeight} · ${r.fontWeight}`;
    return toCss(t.type, r);
  };
  return {
    path: t.path,
    layer: t.layer,
    type: t.type,
    description: t.description ?? null,
    alias: typeof t.value === "string" ? t.value : null,
    cssVar: t.layer === "semantic" ? semanticVar(t.path) : t.layer === "component" ? componentVar(t.path) : null,
    tailwind: t.layer === "semantic" ? tailwindHint(t.path) : null,
    value: fmt(t.value),
    darkValue: d ? fmt(d.value) : null,
  };
});

mkdirSync(join(ROOT, "src/styles"), { recursive: true });
mkdirSync(join(ROOT, "src/tokens"), { recursive: true });
writeFileSync(join(ROOT, "src/styles/tokens.css"), css);
writeFileSync(join(ROOT, "src/tokens/tokens.json"), JSON.stringify(docs, null, 2) + "\n");
const count = (l) => tokens.filter((t) => t.layer === l).length;
console.log(`✓ Tokens: ${count("primitive")} primitivos, ${count("semantic")} semánticos (+${dark.length} en oscuro), ${count("component")} de componente`);
