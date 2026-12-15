# ADR 0004: Storybook publicado en GitHub Pages

- Estado: aceptado
- Fecha: 2026-12-15

## Decisión

El catálogo es Storybook. Se publica en GitHub Pages con una GitHub Action en cada push a `main`. Cada PR pasa antes por la CI de comprobaciones.

## Consecuencias

- Hay una demo pública y siempre al día para el portfolio.
- Requiere activar Pages en el repositorio con origen "GitHub Actions".
