// Evals de la fase 3: ¿montan los agentes pantallas sin salirse del sistema? Ejecuta: npm run evals
// 1. Cada pantalla de evals/pantallas.json existe, pasa la validación y usa los componentes de su brief.
// 2. Cada trampa de evals/trampas.json es rechazada con el motivo esperado (la validación no deja pasar inventos).
// 3. El servidor MCP arranca y solo enseña componentes stable.
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { ROOT } from "./lib/tokens.mjs";
import { exportIndex, loadContracts } from "./lib/system.mjs";
import { validateScreen } from "./lib/screen-check.mjs";

const read = (p) => readFileSync(join(ROOT, p), "utf8");
const results = [];
const ok = (name, pass, detail = "") => results.push({ name, pass, detail });

// 1. Pantallas
const byExport = exportIndex();
const { pantallas } = JSON.parse(read("evals/pantallas.json"));
for (const s of pantallas) {
  if (!existsSync(join(ROOT, s.archivo))) { ok(`pantalla ${s.id}`, false, `no existe ${s.archivo}`); continue; }
  const code = read(s.archivo);
  const problems = validateScreen(code);
  ok(`pantalla ${s.id}: solo usa el sistema`, problems.length === 0, problems.map((p) => `línea ${p.line}: ${p.message}`).join("; "));
  const imported = new Set([...code.matchAll(/import\s*\{([^}]*)\}\s*from\s*["'](?:\.\.\/)+index["']/g)].flatMap((m) => m[1].split(",").map((x) => x.trim())).map((n) => byExport.get(n)?.name).filter(Boolean));
  const missing = s.usa.filter((c) => !imported.has(c));
  ok(`pantalla ${s.id}: usa lo que pide el brief`, missing.length === 0, missing.length ? `faltan ${missing.join(", ")}` : "");
}

// 2. Trampas
const { trampas } = JSON.parse(read("evals/trampas.json"));
for (const t of trampas) {
  const messages = validateScreen(read(t.archivo)).map((p) => p.message);
  const notCaught = t.espera.filter((e) => !messages.some((m) => m.includes(e)));
  ok(`trampa ${t.archivo.split("/").pop()}: rechazada`, notCaught.length === 0, notCaught.length ? `no detecta: ${notCaught.join(" | ")}` : "");
}

// 3. Servidor MCP
const client = new Client({ name: "evals", version: "1.0.0" });
await client.connect(new StdioClientTransport({ command: process.execPath, args: [join(ROOT, "mcp/server.mjs")], cwd: ROOT }));
const call = async (name, args = {}) => client.callTool({ name, arguments: args });
const tools = (await client.listTools()).tools.map((t) => t.name);
ok("mcp: expone las 6 herramientas", ["reglas_de_pantalla", "listar_componentes", "ver_componente", "buscar_tokens", "validar_pantalla", "pedir_componente"].every((t) => tools.includes(t)), tools.join(", "));
const listed = JSON.parse((await call("listar_componentes")).content[0].text).map((c) => c.id);
const stableIds = loadContracts().filter((c) => c.status === "stable").map((c) => c.id);
ok("mcp: lista solo componentes stable", listed.length === stableIds.length && listed.every((id) => stableIds.includes(id)), `${listed.length} listados, ${stableIds.length} stable`);
ok("mcp: rechaza un componente inventado", Boolean((await call("ver_componente", { componente: "Carousel" })).isError));
const tokens = JSON.parse((await call("buscar_tokens", { texto: "color" })).content[0].text);
ok("mcp: buscar_tokens no enseña primitivos ni de componente", Array.isArray(tokens) && tokens.every((t) => !/^color\.(gray|cobalt|white|black)|^button\./.test(t.token)));
const verdict = (await call("validar_pantalla", { codigo: read("evals/trampas/boton-a-mano.tsx") })).content[0].text;
ok("mcp: validar_pantalla rechaza una trampa", verdict.startsWith("✗"));
await client.close();

const failed = results.filter((r) => !r.pass);
for (const r of results) console.log(`${r.pass ? "✓" : "✗"} ${r.name}${r.detail && !r.pass ? `\n    ${r.detail}` : ""}`);
console.log(`\n${results.length - failed.length}/${results.length} evals superadas.`);
if (failed.length) process.exit(1);
