#!/usr/bin/env node
// Servidor MCP del sistema de diseño Tiko.
// Es la puerta por la que los agentes que montan pantallas consultan el sistema: solo ven componentes stable,
// sus contratos y los tokens semánticos, y pueden validar una pantalla antes de entregarla.
// Arranque: npm run mcp (Claude Code lo arranca solo gracias a .mcp.json).
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { ROOT } from "../scripts/lib/tokens.mjs";
import { exportsOf, loadContracts, semanticTokens } from "../scripts/lib/system.mjs";
import { validateScreen } from "../scripts/lib/screen-check.mjs";

const pkg = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8"));

const INSTRUCTIONS = `Sistema de diseño Tiko (app iOS de tickets de compra). Úsalo para montar pantallas sin inventar nada.

Flujo obligatorio:
1. reglas_de_pantalla: lee las reglas una vez al empezar.
2. listar_componentes: mira qué componentes stable hay y para qué sirve cada uno.
3. ver_componente: lee el contrato completo de cada componente que vayas a usar (props, valores, accesibilidad, ejemplos).
4. buscar_tokens: para la maquetación entre componentes (márgenes, separaciones, estilos de texto) usa solo utilidades semánticas.
   Los textos van en textos.ts, en español y en inglés (reglas_de_pantalla, regla 9).
5. validar_pantalla: pasa el código completo de la pantalla. Corrige hasta que no haya problemas.
6. Si necesitas algo que el sistema no tiene, NO lo improvises: llama a pedir_componente y para.

Solo existen los componentes que devuelve listar_componentes. Cualquier otro (o uno que no esté en stable) no se puede usar.`;

const server = new McpServer({ name: "tiko-design-system", version: pkg.version }, { instructions: INSTRUCTIONS });

const text = (value) => ({ content: [{ type: "text", text: typeof value === "string" ? value : JSON.stringify(value, null, 2) }] });
const stable = () => loadContracts().filter((c) => c.status === "stable");

server.registerTool(
  "reglas_de_pantalla",
  {
    title: "Reglas para montar pantallas",
    description: "Reglas que debe cumplir toda pantalla de Tiko. Léelas antes de escribir código.",
    inputSchema: {},
  },
  async () =>
    text(`# Reglas para montar una pantalla de Tiko

1. Solo componentes stable, importados desde el punto de entrada del sistema: \`import { Button, Card } from "../../index";\` (desde src/screens/<id>/).
   Nada de importar desde src/components/... ni desde radix-ui.
2. Importaciones permitidas: el sistema, "react" y los iconos de "lucide-react". Nada más.
3. Variantes, no estilos: el aspecto de un componente se cambia con sus props (variant, size, tone…). A un componente del sistema solo se le pasan clases de colocación (margen, ancho, flex), nunca de color, tipografía, radio, sombra ni relleno.
4. Entre componentes, maqueta con utilidades semánticas (buscar_tokens): gap-stack-md, px-screen-gutter, text-title-md, text-content-muted…
   Prohibido: colores sueltos (#fff, rgb()), valores arbitrarios (p-[13px]), escalas numéricas (p-4, gap-2), colores de Tailwind (bg-blue-500), modificadores de opacidad (bg-surface-raised/80), style={{…}} y variables CSS.
5. Nada de controles HTML a mano (<button>, <input>, role="button", onClick en un div). Si el sistema no tiene el control, pide el componente.
6. Accesibilidad WCAG 2.2 AA: cada control con etiqueta accesible (aria-label si solo lleva icono), títulos en orden, textos alternativos.
7. Zonas seguras de iOS: NavigationBar y TabBar ya las aplican. Si una pantalla no lleva barra, usa pt-safe-top, pb-safe-bottom y px-safe.
8. Si falta algo, no se improvisa: pedir_componente y parar. Una pantalla incompleta es mejor que una inventada.
9. Textos en dos idiomas (ADR 0008): ningún texto se escribe tal cual. Van en \`src/screens/<id>/textos.ts\` con \`defineTextos({ es: {…}, en: {…} })\` y se leen con \`const t = useTextos(textos)\` (importa \`defineTextos\`, \`useTextos\` y \`useFormato\` desde el sistema). Fechas en ISO y precios en euros: se formatean con \`useFormato()\` (\`f.fecha("2025-03-12")\`, \`f.precio(449.99)\`).
10. Antes de entregar, validar_pantalla tiene que devolver cero problemas, y \`npm run verify\` tiene que pasar.`)
);

server.registerTool(
  "listar_componentes",
  {
    title: "Componentes disponibles",
    description: "Lista los componentes stable del sistema: los únicos que se pueden usar en una pantalla.",
    inputSchema: {},
  },
  async () =>
    text(
      stable().map((c) => ({
        id: c.id,
        nombre: c.name,
        version: c.version,
        para_que_sirve: c.purpose,
        exporta: exportsOf(c.id),
      }))
    )
);

server.registerTool(
  "ver_componente",
  {
    title: "Contrato de un componente",
    description: "Devuelve el contrato completo de un componente stable: props y sus valores, estados, accesibilidad, cuándo no usarlo y ejemplos. Acepta el id (text-field) o el nombre (TextField).",
    inputSchema: { componente: z.string().describe("id o nombre del componente, por ejemplo button o Button") },
  },
  async ({ componente }) => {
    const key = componente.trim().toLowerCase();
    const all = loadContracts();
    const c = all.find((x) => x.id === key || x.name.toLowerCase() === key || exportsOf(x.id).some((n) => n.toLowerCase() === key));
    if (!c) {
      return { ...text(`"${componente}" no existe en el sistema. No lo inventes: usa pedir_componente. Disponibles: ${stable().map((x) => x.name).join(", ")}.`), isError: true };
    }
    if (c.status !== "stable") {
      return { ...text(`${c.name} está en "${c.status}" y no se puede usar en pantallas. Solo una persona puede pasarlo a stable.`), isError: true };
    }
    const { $schema, source, story, tokens, states, ...rest } = c;
    return text({
      ...rest,
      importar: `import { ${exportsOf(c.id).join(", ")} } from "../../index";`,
      estados: states.map((s) => s.name),
      nota: "Los tokens del componente son internos: no los uses en la pantalla. Su aspecto se elige con las props.",
    });
  }
);

server.registerTool(
  "buscar_tokens",
  {
    title: "Tokens semánticos",
    description: "Busca tokens semánticos y su utilidad de Tailwind para maquetar entre componentes (separaciones, márgenes de pantalla, textos y fondos). Solo devuelve tokens semánticos: los primitivos y los de componente no se usan en pantallas.",
    inputSchema: {
      texto: z.string().optional().describe("Filtra por ruta o descripción, por ejemplo 'stack', 'muted' o 'title'"),
      grupo: z.enum(["color", "space", "size", "radius", "typography", "elevation", "breakpoint", "container", "blur", "motion", "opacity", "fontFamily"]).optional(),
    },
  },
  async ({ texto, grupo }) => {
    const q = texto?.toLowerCase();
    const list = semanticTokens()
      .filter((t) => !grupo || t.path.startsWith(grupo + "."))
      .filter((t) => !q || t.path.toLowerCase().includes(q) || (t.description ?? "").toLowerCase().includes(q))
      .map((t) => ({ token: t.path, utilidad: t.tailwind, valor: t.darkValue ? `${t.value} (oscuro: ${t.darkValue})` : t.value, uso: t.description }));
    return text(list.length ? list : "Ningún token coincide. No inventes uno: si de verdad falta, pídelo con pedir_componente.");
  }
);

server.registerTool(
  "validar_pantalla",
  {
    title: "Validar una pantalla",
    description: "Comprueba que el código de una pantalla usa solo el sistema: componentes stable, utilidades semánticas, sin valores sueltos ni controles a mano. Devuelve la lista de problemas (vacía si está bien).",
    inputSchema: { codigo: z.string().describe("Código TSX completo de la pantalla") },
  },
  async ({ codigo }) => {
    const problems = validateScreen(codigo);
    if (!problems.length) return text("✓ La pantalla solo usa el sistema. Ejecuta npm run verify antes de entregarla.");
    return text(`✗ ${problems.length} problema(s):\n\n${problems.map((p) => `Línea ${p.line}: ${p.message}\n    ${p.code}`).join("\n")}`);
  }
);

server.registerTool(
  "pedir_componente",
  {
    title: "Pedir un componente que falta",
    description: "Úsalo cuando la pantalla necesita algo que el sistema no tiene (componente, variante o token). Devuelve la petición redactada para la persona. Después, para: no improvises.",
    inputSchema: {
      nombre: z.string().describe("Nombre propuesto, por ejemplo ProgressBar o variante 'warning' de Badge"),
      pantalla: z.string().describe("Pantalla que lo necesita"),
      motivo: z.string().describe("Qué necesita la pantalla y por qué ningún componente stable sirve"),
    },
  },
  async ({ nombre, pantalla, motivo }) =>
    text(`PETICIÓN DE COMPONENTE (bucle de construcción)

Componente: ${nombre}
Pantalla: ${pantalla}
Motivo: ${motivo}

Siguiente paso: para de montar esta parte de la pantalla y entrega esta petición a la persona.
El componente se crea con .claude/skills/crear-componente/SKILL.md, nace en draft y solo una persona lo pasa a stable.
Hasta entonces, no lo sustituyas por HTML a mano ni por otro componente forzado.`)
);

await server.connect(new StdioServerTransport());
