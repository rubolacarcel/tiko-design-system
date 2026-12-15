# Tiko Design System

Sistema de diseño **agéntico**: agentes de IA lo construyen y lo usan dentro de unos guardarraíles, y una persona revisa y aprueba cada cambio.
El caso de demostración es **Tiko**, una app de iOS para guardar tickets de compra, avisar del fin de la garantía y ofrecer seguros y accesorios.

- Catálogo (Storybook): https://rubolacarcel.github.io/tiko-design-system/
- Instrucciones para agentes: [AGENTS.md](AGENTS.md)
- Decisiones: [docs/adr](docs/adr/README.md)

## Cómo funciona, en corto

1. **Tokens** (`tokens/`): los valores de diseño en tres capas. Primitivos (la paleta), semánticos (para qué sirve cada color o espacio) y de componente.
2. **Componentes** (`src/components/`): React + Tailwind sobre Radix. Cada uno tiene un **contrato** en `contracts/` que dice para qué sirve, qué props acepta y qué tokens usa.
3. **Guardarraíles**: `npm run check` bloquea valores sueltos, tokens mal enlazados, contrastes insuficientes y contratos incompletos.
4. **Storybook**: enseña todo y se publica solo en GitHub Pages al fusionar en `main`.

## Probarlo en local

Necesitas Node 22.

```bash
npm install
npm run storybook
```
