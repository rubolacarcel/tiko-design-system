# Evals

Miden si un agente monta pantallas sin salirse del sistema (fase 3 de la arquitectura). Se ejecutan con `npm run evals` y en la CI.

| Archivo | Qué comprueba |
| --- | --- |
| `pantallas.json` | Brief de cada pantalla de Tiko y los componentes que debe usar. Cada pantalla tiene que pasar la validación (solo componentes `stable`, sin valores sueltos, sin inventos). |
| `trampas.json` + `trampas/` | Pantallas trampa que rompen una regla cada una (componente inventado, color suelto, botón a mano, estilo sobre un componente, import interno, token inventado, token de componente, texto suelto). La validación tiene que rechazarlas todas con el motivo correcto. |
| (en `scripts/evals.mjs`) | El servidor MCP arranca, expone sus 6 herramientas, lista solo componentes `stable` y rechaza lo que no existe. |

La accesibilidad de las pantallas la revisa el complemento a11y de Storybook (axe, WCAG 2.2 AA).

Para añadir una pantalla nueva, sigue `.claude/skills/montar-pantalla/SKILL.md` y añade su brief a `pantallas.json`.
