# Changelog

Todos los cambios del sistema. Versionado semántico: un cambio que rompe pantallas sube la versión mayor.

## [0.1.1] - 2026-12-15

### Corregido
- Badge y Button: los iconos ahora se ajustan a su tamaño de token (16 px en Badge, 20 px en Button) y quedan centrados con el texto. Antes se pintaban a 24 px y se salían por abajo.

## [0.1.0] - 2026-12-15

### Añadido
- Base del proyecto: React 19, TypeScript, Tailwind CSS v4, Radix y Storybook.
- Tokens DTCG en tres capas: primitivos, semánticos (modo claro y oscuro) y de componente.
- Generador y validador de tokens (`npm run tokens`).
- Guardarraíles: `AGENTS.md`, reglas, contratos de componente, skills y `npm run check` (tokens, contraste AA, contratos, valores sueltos).
- Componentes en `draft`: Button, Badge, Spinner, TextField, Checkbox, Switch, Card.
- Páginas de fundamentos en Storybook: colores, tipografía, espaciado, radios y sombras.
- CI en cada PR y publicación de Storybook en GitHub Pages.
- ADR 0001 a 0004.
