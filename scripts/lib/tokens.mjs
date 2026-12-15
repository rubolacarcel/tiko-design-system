// Carga, valida y resuelve los tokens DTCG (formato W3C Design Tokens 2025.10).
// La usan build-tokens.mjs (genera CSS) y check.mjs (guardarraíles).
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

export const ROOT = new URL("../../", import.meta.url).pathname;
const TOKENS_DIR = join(ROOT, "tokens");
const REF = /^\{([^}]+)\}$/;

const readJson = (file) => JSON.parse(readFileSync(file, "utf8"));

/** Recorre un archivo DTCG y devuelve sus tokens planos, con el $type heredado del grupo. */
function flatten(node, layer, file, path = [], inheritedType) {
  const out = [];
  const type = node.$type ?? inheritedType;
  if ("$value" in node) {
    out.push({ path: path.join("."), layer, file, type, value: node.$value, description: node.$description });
    return out;
  }
  for (const [key, child] of Object.entries(node)) {
    if (key.startsWith("$") || typeof child !== "object" || child === null) continue;
    out.push(...flatten(child, layer, file, [...path, key], type));
  }
  return out;
}

export function loadTokens() {
  const tokens = [
    ...flatten(readJson(join(TOKENS_DIR, "primitives.json")), "primitive", "tokens/primitives.json"),
    ...flatten(readJson(join(TOKENS_DIR, "semantic.light.json")), "semantic", "tokens/semantic.light.json"),
  ];
  for (const f of readdirSync(join(TOKENS_DIR, "component")).filter((f) => f.endsWith(".json")).sort()) {
    tokens.push(...flatten(readJson(join(TOKENS_DIR, "component", f)), "component", `tokens/component/${f}`));
  }
  const dark = flatten(readJson(join(TOKENS_DIR, "semantic.dark.json")), "semantic-dark", "tokens/semantic.dark.json");
  return { tokens, dark, byPath: new Map(tokens.map((t) => [t.path, t])) };
}

/** Todas las referencias {a.b.c} que contiene un valor (simple o compuesto). */
export function refsIn(value) {
  if (typeof value === "string") {
    const m = value.match(REF);
    return m ? [m[1]] : [];
  }
  if (Array.isArray(value)) return value.flatMap(refsIn);
  if (value && typeof value === "object") return Object.values(value).flatMap(refsIn);
  return [];
}

/** Sustituye las referencias por su valor final (recursivo). */
export function resolve(value, byPath, seen = []) {
  if (typeof value === "string") {
    const m = value.match(REF);
    if (!m) return value;
    const target = byPath.get(m[1]);
    if (!target) throw new Error(`Referencia rota: {${m[1]}}`);
    if (seen.includes(m[1])) throw new Error(`Referencia circular: ${[...seen, m[1]].join(" -> ")}`);
    return resolve(target.value, byPath, [...seen, m[1]]);
  }
  // Un color DTCG es un objeto con colorSpace; no hay que recorrerlo.
  if (value && typeof value === "object" && "colorSpace" in value) return value;
  if (Array.isArray(value)) return value.map((v) => resolve(v, byPath, seen));
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, resolve(v, byPath, seen)]));
  }
  return value;
}

// ---------- Conversión de valores DTCG a CSS ----------

export function colorToCss(c) {
  const alpha = c.alpha ?? 1;
  if (alpha === 1 && c.hex) return c.hex;
  const [r, g, b] = c.components.map((v) => Math.round(v * 255));
  return `rgb(${r} ${g} ${b} / ${alpha})`;
}
const dim = (d) => `${d.value}${d.unit}`;

export function toCss(type, v) {
  switch (type) {
    case "color": return colorToCss(v);
    case "dimension": return dim(v);
    case "duration": return dim(v);
    case "number":
    case "fontWeight": return String(v);
    case "fontFamily": return (Array.isArray(v) ? v : [v]).map((f) => (/\s/.test(f) ? `"${f}"` : f)).join(", ");
    case "cubicBezier": return `cubic-bezier(${v.join(", ")})`;
    case "shadow":
      return (Array.isArray(v) ? v : [v])
        .map((s) => `${s.inset ? "inset " : ""}${dim(s.offsetX)} ${dim(s.offsetY)} ${dim(s.blur)} ${dim(s.spread)} ${colorToCss(s.color)}`)
        .join(", ");
    default: throw new Error(`Tipo sin conversión a CSS: ${type}`);
  }
}

// ---------- Nombres de variables CSS y utilidades de Tailwind ----------

/** Variable CSS de un token semántico. Sigue los espacios de nombres de Tailwind v4. */
export function semanticVar(path) {
  const [group, ...rest] = path.split(".");
  const name = rest.join("-");
  switch (group) {
    case "color": return `--color-${name}`;
    case "space":
    case "size": return `--spacing-${name}`;
    case "radius": return `--radius-${name}`;
    case "typography": return `--text-${name}`;
    case "fontFamily": return `--font-${name}`;
    case "elevation": return `--shadow-${name}`;
    case "breakpoint": return `--breakpoint-${name}`;
    case "container": return `--container-${name}`;
    case "motion": return rest[0] === "easing" ? `--ease-${rest.slice(1).join("-")}` : `--motion-${name}`;
    case "opacity": return `--opacity-${name}`;
    case "blur": return `--blur-${name}`;
    default: throw new Error(`Grupo semántico desconocido: ${group} (${path})`);
  }
}

/** Ejemplo de utilidad de Tailwind para la documentación. */
export function tailwindHint(path) {
  const v = semanticVar(path);
  const base = v.replace(/^--(color|spacing|radius|text|font|shadow|ease)-/, "");
  if (v.startsWith("--color-surface") || v.startsWith("--color-action") || v.endsWith("-surface")) return `bg-${base}`;
  if (v.startsWith("--color-line")) return `border-${base}`;
  if (v.startsWith("--color-")) return `text-${base}`;
  if (path.startsWith("space.inset")) return `p-${base}`;
  if (path.startsWith("space.stack")) return `gap-${base}`;
  if (path.startsWith("space.inline")) return `gap-${base}`;
  if (path.startsWith("space.screen")) return `px-${base}`;
  if (path.startsWith("size.")) return `size-${base} / h-${base}`;
  if (v.startsWith("--radius-")) return `rounded-${base}`;
  if (v.startsWith("--text-")) return `text-${base}`;
  if (v.startsWith("--font-")) return `font-${base}`;
  if (v.startsWith("--shadow-")) return `shadow-${base}`;
  if (v.startsWith("--ease-")) return `ease-${base}`;
  if (v.startsWith("--breakpoint-")) return `${base}:`;
  if (v.startsWith("--container-")) return `max-w-${v.replace("--container-", "")}`;
  if (v.startsWith("--blur-")) return `backdrop-${v.slice(2)}`;
  return `var(${v})`;
}

export const componentVar = (path) => `--${path.split(".").join("-")}`;
export const cssVarOf = (t) => (t.layer === "component" ? componentVar(t.path) : t.layer === "semantic" ? semanticVar(t.path) : null);

// ---------- Validación (guardarraíles de tokens) ----------

const TYPES = new Set(["color", "dimension", "duration", "number", "fontWeight", "fontFamily", "cubicBezier", "shadow", "typography"]);

export function validateTokens({ tokens, dark, byPath }) {
  const errors = [];
  const err = (t, msg) => errors.push(`${t.file} · ${t.path}: ${msg}`);
  const vars = new Map();
  const seenPaths = new Map();
  for (const t of tokens) {
    if (seenPaths.has(t.path)) err(t, `ruta duplicada, ya existe en ${seenPaths.get(t.path)}`);
    seenPaths.set(t.path, t.file);
  }

  for (const t of tokens) {
    if (!t.type) err(t, "sin $type (ni propio ni heredado del grupo)");
    else if (!TYPES.has(t.type)) err(t, `$type desconocido "${t.type}"`);
    const refs = refsIn(t.value);
    for (const r of refs) {
      const target = byPath.get(r);
      if (!target) { err(t, `referencia rota {${r}}`); continue; }
      if (t.layer === "semantic" && target.layer !== "primitive") err(t, `un semántico solo puede apuntar a primitivos, no a {${r}} (${target.layer})`);
      if (t.layer === "component" && target.layer !== "semantic") err(t, `un token de componente solo puede apuntar a semánticos, no a {${r}} (${target.layer})`);
      if (t.layer === "component" && target.type !== t.type) err(t, `tipo ${t.type} apunta a un token de tipo ${target.type}`);
    }
    if (t.layer !== "primitive") {
      if (refs.length === 0) err(t, "valor suelto: los semánticos y de componente deben ser referencias {…}");
      if (!t.description) err(t, "falta $description (los agentes la usan para elegir el token)");
    }
    if (t.layer === "component" && !t.file.endsWith(`/${t.path.split(".")[0]}.json`)) err(t, "el token de componente debe vivir en el archivo con su nombre");
    try { resolve(t.value, byPath); } catch (e) { err(t, e.message); }
    const v = cssVarOf(t);
    if (v) {
      try {
        if (vars.has(v)) err(t, `colisión de variable CSS ${v} con ${vars.get(v)}`);
        vars.set(v, t.path);
      } catch (e) { err(t, e.message); }
    }
  }
  for (const d of dark) {
    const base = byPath.get(d.path);
    if (!base || base.layer !== "semantic") { err(d, "el modo oscuro redefine un token semántico que no existe en el modo claro"); continue; }
    if (base.type !== "color") err(d, "el modo oscuro solo redefine colores");
    for (const r of refsIn(d.value)) {
      const target = byPath.get(r);
      if (!target) err(d, `referencia rota {${r}}`);
      else if (target.layer !== "primitive") err(d, `debe apuntar a un primitivo, no a {${r}}`);
    }
  }
  return errors;
}

// ---------- Contraste WCAG ----------

function luminance(c) {
  const lin = c.components.map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
}
export function contrast(a, b) {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}
