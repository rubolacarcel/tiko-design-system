# Changelog

Todos los cambios del sistema. Versionado semántico: un cambio que rompe pantallas sube la versión mayor.

## [0.2.2] - 2026-12-15

### Cambiado
- Badge: radio de 2 px en lugar de píldora (petición de Ruben). Nuevo primitivo `radius.half` y semántico `radius.tag`.
- Historias de BrandLogo: la primera y la de tamaños muestran el logo de Allianz; las iniciales quedan en una historia aparte.

## [0.2.1] - 2026-12-15

### Cambiado
- Logo real de Allianz (emblema) en la oferta de seguro y en las historias de BrandLogo. Los logos de la demo viven en `.storybook/public/logos/`.

## [0.2.0] - 2026-12-15

### Añadido
- Componente BrandLogo (`draft`): logo de una marca sobre placa clara, con iniciales si no hay imagen. Sobre Radix Avatar.
- Tokens semánticos `color.surface.logo` y `size.logo.sm/md/lg`; tokens de componente `brand-logo.*`.
- Card "Oferta de seguro (Tiko)": logo de la aseguradora y línea de prueba social ("+100 personas lo contrataron este mes").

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
