# ADR 0006: Los agentes montan pantallas a través de un servidor MCP propio

- Estado: propuesto (pendiente de que Ruben fusione el PR)
- Fecha: 2026-12-15

## Contexto

Con los componentes en `stable`, toca el segundo bucle de la arquitectura: agentes que montan pantallas usando solo el sistema. Si el agente lee el repositorio entero, ve también primitivos, tokens de componente y código interno, y es fácil que copie valores o improvise.

## Decisión

1. **Servidor MCP en el repositorio** (`mcp/server.mjs`, arranque con `npm run mcp`; Claude Code lo detecta por `.mcp.json`). Lee los contratos y tokens en el momento, así que siempre refleja el estado real.
2. **Solo expone lo que una pantalla puede usar**: componentes `stable` con su contrato, y tokens semánticos con su utilidad de Tailwind. Nunca primitivos ni tokens de componente.
3. **Seis herramientas**: `reglas_de_pantalla`, `listar_componentes`, `ver_componente`, `buscar_tokens`, `validar_pantalla` y `pedir_componente`. Esta última redacta la petición para la persona y obliga a parar (regla 8: no se improvisa).
4. **Una sola validación de pantallas** (`scripts/lib/screen-check.mjs`), compartida por el MCP y por `npm run check`. Las pantallas viven en `src/screens/<id>/` y la CI las valida en cada PR.
5. **Qué comprueba**: importaciones solo desde el punto de entrada del sistema, `react` y `lucide-react`; solo componentes `stable`; sin valores sueltos ni utilidades que no sean tokens semánticos; sin clases de aspecto sobre componentes del sistema; sin controles HTML a mano ni estilos en línea.

## Consecuencias

- Un agente no puede "inventar" un componente o un color sin que el MCP y la CI lo marquen.
- Si una pantalla necesita algo nuevo, se vuelve al bucle de construcción (skill `crear-componente`) y una persona lo aprueba.
- Las reglas de valores sueltos viven ahora en `scripts/lib/system.mjs` y las comparten componentes y pantallas.
