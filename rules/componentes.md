# Reglas de componentes

1. Una carpeta por componente: `src/components/<id>/` con `<Nombre>.tsx`, `<Nombre>.stories.tsx` e `index.ts`. El `id` va en kebab-case y es el mismo en el contrato y en los tokens.
2. Construye sobre Radix (`import { X } from "radix-ui"`) cuando exista la primitiva: checkbox, switch, radio, dialog, popover, tooltip, tabs, select… shadcn/ui puede servir de referencia de API, pero el código es propio.
3. Variantes con `cva` y clases unidas con `cn()` (`src/lib/cn.ts`). Expón `className` para composición, pero las pantallas no deben usarlo para cambiar colores ni espaciados.
4. Props en inglés (estándar de React); textos por defecto, documentación y comentarios en español.
5. Cada prop pública y cada valor de variante aparece en el contrato, con descripción.
6. Historias: título `Componentes/<Nombre>`, una historia por variante y por estado relevante, y al menos un ejemplo con contenido real de Tiko.
7. Estado nuevo = `draft`. Al subir de estado se actualiza `version` en el contrato y se anota en `CHANGELOG.md`.
8. Nada de `style={...}` en componentes, ni dependencias nuevas sin ADR.
