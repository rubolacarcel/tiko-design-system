# ADR 0001: El repositorio es la fuente de verdad

- Estado: aceptado
- Fecha: 2026-12-15

## Contexto

El sistema lo construyen agentes y lo usan varias herramientas: Storybook, Claude Design para ver y retocar pantallas, y Framer para el caso de estudio.

## Decisión

Los tokens, componentes, contratos y reglas viven en este repositorio Git. Las demás herramientas leen de aquí. Todo cambio entra por pull request y lo aprueba una persona. No se usa Figma en la v1.

## Consecuencias

- Los cambios se pueden revisar y deshacer.
- Lo que se retoque en Claude Design tiene que volver al repositorio por PR para formar parte del sistema.
