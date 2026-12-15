# ADR 0003: React, Tailwind v4 y Radix; componentes propios

- Estado: aceptado
- Fecha: 2026-12-15

## Decisión

Componentes en React 19 + TypeScript, estilos con Tailwind CSS v4 alimentado por los tokens, y comportamiento accesible con las primitivas de Radix (`radix-ui`). Los agentes escriben cada componente; shadcn/ui solo sirve de referencia, no se instala ni se copia.

## Consecuencias

- Teclado, foco y ARIA vienen resueltos por Radix.
- El sistema es obra de los agentes, lo que es la tesis del caso de estudio.
