# ADR 0002: Tokens en formato DTCG con tres capas

- Estado: aceptado
- Fecha: 2026-12-15

## Decisión

Los tokens se escriben en JSON con el formato W3C Design Tokens (DTCG 2025.10) en tres capas: primitivos, semánticos (con modo claro y oscuro) y de componente. Un script propio (`scripts/build-tokens.mjs`) los valida y genera el CSS; no se usa Style Dictionary para mantener el flujo pequeño y legible.

El tema de Tailwind se vacía (`--*: initial`) y solo recibe tokens semánticos, para que las utilidades por defecto (`bg-blue-500`, `p-4`) no existan.

## Consecuencias

- Un agente no puede usar un valor fuera del sistema sin que falle el check.
- Añadir un grupo semántico nuevo requiere tocar `scripts/lib/tokens.mjs` y un ADR.
