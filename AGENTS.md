# AGENTS.md

Punto de entrada para cualquier agente que trabaje en este repositorio. Léelo entero antes de crear o cambiar nada.

## Qué es esto

**Tiko Design System**: un sistema de diseño que construyen y usan agentes, con una persona que revisa y aprueba cada cambio.
Caso de demostración: **Tiko**, una app de **iOS** (prototipo web con aspecto de iOS, ver `docs/adr/0005-tiko-app-ios.md`) para guardar tickets de compra, avisar del fin de la garantía y ofrecer
seguros y accesorios relacionados (venta cruzada con marcas reales).

Stack: React 19 + TypeScript, Tailwind CSS v4, primitivas accesibles de Radix (`radix-ui`), iconos de `lucide-react`,
Storybook como catálogo. Los tokens siguen el formato W3C Design Tokens (DTCG 2025.10).

## Mapa del repositorio

| Ruta | Qué hay | ¿Se edita a mano? |
| --- | --- | --- |
| `tokens/primitives.json` | Capa 1: paleta y escalas en bruto | Sí, con cuidado |
| `tokens/semantic.light.json` / `semantic.dark.json` | Capa 2: significado de uso, modo claro y oscuro | Sí |
| `tokens/component/<id>.json` | Capa 3: decisiones locales de un componente | Sí |
| `src/styles/tokens.css`, `src/tokens/tokens.json` | Generados por `npm run tokens` | **No** |
| `contracts/<id>.json` | Contrato de cada componente (esquema en `contracts/_schema.json`) | Sí |
| `src/components/<id>/` | Código, historia e `index.ts` de cada componente | Sí |
| `src/index.ts` | Exportaciones públicas | Sí |
| `rules/` | Reglas detalladas por tema | Solo con ADR |
| `.claude/skills/` | Pasos para tareas repetidas (crear componente, añadir token) | Sí |
| `docs/adr/` | Decisiones de arquitectura ya tomadas | Solo añadir |
| `quality/contrast-pairs.json` | Pares de color que deben cumplir AA | Sí |
| `scripts/` | Generador de tokens y comprobaciones | Con cuidado |
| `evals/` | Briefs de prueba para medir a los agentes (fase 3) | Sí |
| `mcp/server.mjs` | Servidor MCP: lo que ven los agentes que montan pantallas | Con cuidado |
| `src/screens/<id>/` | Pantallas de Tiko montadas solo con el sistema (con su `textos.ts` en español e inglés) | Sí |
| `src/i18n/` | Idioma: diccionarios `{ es, en }`, `useTextos`, `useFormato` (fechas y precios) | Con cuidado |
| `src/flows/<id>/` | Prototipos navegables que encadenan pantallas | Sí |
| `dist/` | Librería compilada por `npm run build` (para Claude Design) | **No** |
| `.design-sync/` | Configuración y reglas para `/design-sync` (Claude Design) | Sí |

## Reglas críticas

Estas reglas no se negocian. `npm run check` comprueba la mayoría y la CI bloquea el PR si fallan.

1. **Sin valores sueltos.** Ni colores (`#fff`, `rgb()`), ni valores arbitrarios de Tailwind (`p-[13px]`), ni espaciados numéricos (`p-4`, `gap-2`). Todo sale de un token.
2. **Capas de tokens.** Los semánticos apuntan solo a primitivos. Los de componente apuntan solo a semánticos. Pantallas y componentes nunca usan primitivos.
3. **Cada componente usa solo sus tokens de componente** (`--button-*` en Button) y, si le hace falta, utilidades semánticas (`text-content-muted`). Nunca los tokens de otro componente.
4. **Sin contrato no hay componente.** Cada carpeta de `src/components/` tiene su `contracts/<id>.json`, su historia y su `tokens/component/<id>.json`. Si cambias props, variantes o tokens, actualiza el contrato en el mismo PR.
5. **Variantes, no estilos.** Para cambiar el aspecto se usa una prop del contrato (`variant="danger"`), no clases añadidas a mano.
6. **Accesibilidad WCAG 2.2 AA.** Área de toque mínima de 44 px en móvil, foco visible, etiqueta accesible en todo control, contraste comprobado en `quality/contrast-pairs.json`. Usa la primitiva de Radix cuando exista.
7. **Las pantallas solo usan componentes `stable`.** Un componente nace en `draft`; solo una persona lo pasa a `beta` o `stable`. Ningún agente cambia el `status` por su cuenta.
8. **Si falta un componente, no se improvisa.** El agente que monta una pantalla se para y pide el componente (bucle de construcción).
9. **No reabras decisiones.** Lo que está en `docs/adr/` está decidido. Si crees que hay que cambiarlo, propón un ADR nuevo y espera aprobación.
10. **No edites archivos generados.** Cambia `tokens/*.json` y ejecuta `npm run tokens`.
11. **Sin textos sueltos.** Pantallas y flujos escriben sus textos en `textos.ts`, en español y en inglés, y los leen con `useTextos`; fechas (ISO) y precios (euros) se formatean con `useFormato` (ADR 0008).
12. **Nada se fusiona sin una persona.** Todo cambio entra por pull request, con su entrada en `CHANGELOG.md`.

Excepción conocida: anchos de borde y contorno de 1 o 2 px (`border`, `border-2`, `outline-2`, `outline-offset-2`) se escriben tal cual.

## Cómo se usan los tokens en Tailwind

El tema de Tailwind está vaciado (`--*: initial`) y solo contiene tokens semánticos, así que las utilidades por defecto no existen.
La regla de nombres es fija: ruta del token → variable CSS → utilidad.

| Token semántico | Variable CSS | Utilidad |
| --- | --- | --- |
| `color.surface.raised` | `--color-surface-raised` | `bg-surface-raised` |
| `color.content.muted` | `--color-content-muted` | `text-content-muted` |
| `color.line.default` | `--color-line-default` | `border-line-default` |
| `space.inset.md` | `--spacing-inset-md` | `p-inset-md` |
| `space.stack.sm` | `--spacing-stack-sm` | `gap-stack-sm` |
| `size.control.md` | `--spacing-control-md` | `h-control-md` |
| `radius.container` | `--radius-container` | `rounded-container` |
| `typography.title-md` | `--text-title-md` | `text-title-md` |
| `elevation.raised` | `--shadow-raised` | `shadow-raised` |
| `breakpoint.tablet` | `--breakpoint-tablet` | `tablet:` |
| `blur.material` | `--blur-material` | `backdrop-blur-material` |

Tokens de componente: `button.primary.bg` → `--button-primary-bg` → `bg-(--button-primary-bg)`.
Cuando la utilidad es ambigua entre color y tamaño, indica el tipo: `text-(color:--button-primary-fg)`, `border-(color:--card-border)`, `outline-(color:--button-focus-ring)`.

Zonas seguras de iOS (notch y barra inferior): no son tokens. Usa `pt-safe-top`, `pb-safe-bottom` y `px-safe`, definidas en `src/styles/global.css`. NavigationBar y TabBar ya las aplican.

La lista completa, con descripciones, está en `src/tokens/tokens.json` y en Storybook → Fundamentos.

## Comandos

```bash
npm install            # una vez
npm run storybook      # catálogo en http://localhost:6006
npm run tokens         # regenera tokens.css y tokens.json
npm run check          # guardarraíles
npm run typecheck      # tipos
npm run evals          # pantallas, trampas y servidor MCP
npm run build          # librería en dist/ (la usa /design-sync)
npm run verify         # todo lo anterior + compilar librería y Storybook (lo mismo que la CI)
```

Antes de dar una tarea por terminada, `npm run verify` tiene que pasar.

## Montar pantallas: usa el servidor MCP

Para montar una pantalla de Tiko, usa el servidor MCP `tiko` (`.mcp.json`, detalles en `mcp/README.md`). Solo enseña componentes `stable` y tokens semánticos.
Flujo: `reglas_de_pantalla` → `listar_componentes` → `ver_componente` → `buscar_tokens` → escribir en `src/screens/<id>/` → `validar_pantalla` hasta cero problemas.
Si falta algo, `pedir_componente` y para. `npm run check` aplica la misma validación a todo `src/screens/`, y `npm run evals` comprueba los briefs de `evals/pantallas.json` y que las trampas de `evals/trampas/` se rechazan.

Pantallas actuales (Storybook → Pantallas): escanear ticket, revisar datos detectados, mis compras, detalle con garantía, oferta de seguro, accesorios recomendados, avisos, compartir ticket, confirmar y pagar seguro, seguro contratado, ticket original, añadir ticket (papel u online), garantías, avisos, perfil y bienvenida (onboarding de la primera vez).

Flujos (Storybook → Flujos, código en `src/flows/<id>/`): prototipos navegables que encadenan pantallas dentro de `IPhoneFrame`. Un flujo no crea interfaz: solo decide qué pantalla se ve y con qué datos, y a su lado explica el paso. Si un paso necesita una pantalla nueva, se monta antes en `src/screens/` con el MCP. Actual: añadir ticket y contratar seguro (happy path).

## Idiomas

Tiko existe en español (origen) e inglés (ADR 0008). En Storybook, el selector «Idioma» de la barra cambia pantallas, flujos y ejemplos (en la URL: `&globals=idioma:en`). Las historias de componentes escriben sus ejemplos con `t("español", "English")` (`src/foundations/idioma-historias.ts`) y traducen los args de texto con `parameters.en`. Al montar o cambiar una pantalla, revísala en los dos idiomas: que nada se corte.

## Claude Design

El sistema se publica en Claude Design con `/design-sync` (ADR 0007, guía en `docs/claude-design.md`). Solo funciona en una sesión de Claude Code en el ordenador de la persona. La configuración está en `.design-sync/`; `conventions.md` son las reglas que lee el agente de Claude Design: si cambian las reglas de pantalla, actualízalo también.

## Tareas habituales

- Crear o ampliar un componente: `.claude/skills/crear-componente/SKILL.md`
- Montar una pantalla: `.claude/skills/montar-pantalla/SKILL.md`
- Añadir o cambiar un token: `.claude/skills/anadir-token/SKILL.md`
- Reglas detalladas: `rules/tokens.md`, `rules/componentes.md`, `rules/accesibilidad.md`

## Componentes actuales

Button, Badge, Spinner, TextField, DatePicker, Checkbox, Switch, Card, BrandLogo, NavigationBar, TabBar, List, BottomSheet, ActionSheet, SegmentedControl, SearchField, Alert, Banner, CameraScanner, Avatar, PageControl, EmptyState. Todos en `stable` desde la v0.7.0 (aprobado por Ruben); DatePicker, desde la v0.14.0; Avatar, desde la v0.23.0; PageControl, desde la v0.24.0; EmptyState, desde la v0.25.0.

Para ver una pantalla como en el iPhone, envuélvela en `IPhoneFrame` (`src/foundations/IPhoneFrame.tsx`) dentro de su historia. Su estado real está en el campo `status` de cada contrato.
