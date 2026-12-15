# Servidor MCP de Tiko

La puerta por la que los agentes usan el sistema de diseño. Solo enseña componentes `stable` y tokens semánticos, y valida las pantallas antes de entregarlas. Decisión en `docs/adr/0006-servidor-mcp.md`.

## Cómo se conecta

- **Claude Code**: abre el repositorio y acepta el servidor `tiko` que propone `.mcp.json`. No hay que hacer nada más.
- **Otro cliente MCP**: comando `node mcp/server.mjs` (o `npm run mcp`) desde la raíz del repositorio, por stdio. Necesita `npm install` y `npm run tokens` hechos.

## Herramientas

| Herramienta | Para qué |
| --- | --- |
| `reglas_de_pantalla` | Reglas que cumple toda pantalla. Se lee al empezar. |
| `listar_componentes` | Componentes `stable`: id, nombre, versión, para qué sirve y qué exporta. |
| `ver_componente` | Contrato completo de un componente (props, valores, accesibilidad, ejemplos) y la línea de import. |
| `buscar_tokens` | Tokens semánticos y su utilidad de Tailwind, filtrando por texto o grupo. |
| `validar_pantalla` | Valida el código TSX de una pantalla. Lista vacía = solo usa el sistema. |
| `pedir_componente` | Redacta la petición de un componente que falta. Después el agente para. |

## Flujo de un agente

1. `reglas_de_pantalla` → 2. `listar_componentes` → 3. `ver_componente` de cada pieza → 4. `buscar_tokens` para la maquetación → 5. escribir la pantalla en `src/screens/<id>/` → 6. `validar_pantalla` hasta cero problemas → 7. `npm run verify`.

Si falta algo: `pedir_componente` y parar.
