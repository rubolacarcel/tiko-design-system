---
name: crear-componente
description: Crea o amplía un componente del sistema de diseño Tiko (tokens de componente, contrato, código, historia). Úsalo cuando pidan un componente nuevo o una variante nueva.
---

# Crear un componente

Antes de empezar, lee `AGENTS.md`, `rules/componentes.md`, `rules/accesibilidad.md` y un componente parecido que ya exista (por ejemplo, `src/components/button/`).

## Pasos

1. **Decide el `id`** en kebab-case (`bottom-sheet`). Comprueba que no existe ya algo que cubra la necesidad.
2. **Tokens de componente**: crea `tokens/component/<id>.json`. Cada token apunta a un semántico (`{color.surface.raised}`) y lleva `$description`. Si no hay semántico adecuado, primero sigue la skill `anadir-token`.
3. **Genera**: `npm run tokens`.
4. **Código**: `src/components/<id>/<Nombre>.tsx`.
   - Usa la primitiva de Radix si existe (`import { Dialog } from "radix-ui"`).
   - Variantes con `cva`; clases con `cn()`.
   - Solo tokens propios (`bg-(--<id>-bg)`) o utilidades semánticas (`text-content-muted`).
   - Comentario JSDoc en cada prop: es lo que verá Storybook.
5. **Exporta**: `src/components/<id>/index.ts` y una línea en `src/index.ts`.
6. **Contrato**: `contracts/<id>.json` siguiendo `contracts/_schema.json`, con `status: "draft"` y `version: "0.1.0"`. Lista todos los tokens del componente y qué tokens cambia cada estado.
7. **Historia**: `src/components/<id>/<Nombre>.stories.tsx`, título `Componentes/<Nombre>`, una historia por variante y estado, y un ejemplo con contenido de Tiko.
8. **Comprueba**: `npm run verify`. Corrige hasta que pase. Revisa también el panel Accessibility de Storybook.
9. **Changelog**: añade la entrada en `CHANGELOG.md` bajo "Sin publicar".
10. **PR**: abre un pull request. No cambies `status` a `beta` o `stable`: eso lo decide una persona.
