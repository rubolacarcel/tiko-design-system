---
name: anadir-token
description: Añade o cambia un token de diseño en el sistema Tiko respetando las tres capas (primitivo, semántico, componente). Úsalo cuando haga falta un color, espaciado, radio, tipografía o sombra que no existe.
---

# Añadir un token

Lee antes `rules/tokens.md` y busca en `src/tokens/tokens.json` si ya hay un token con el mismo significado. Si existe, úsalo.

## Pasos

1. **¿Qué capa?**
   - Un significado nuevo para pantallas (por ejemplo, el color de un aviso de garantía) → semántico.
   - Una decisión de un solo componente → token de componente.
   - Un valor en bruto que no existe en la paleta o en la escala → primitivo. Necesita aprobación explícita en el PR.
2. **Semántico**: añádelo en `tokens/semantic.light.json` con `$value` que apunte a un primitivo y `$description` que diga cuándo usarlo. Si es un color, añade su valor oscuro en `tokens/semantic.dark.json`.
3. **Contraste**: si es un color de texto o de fondo, añade sus pares a `quality/contrast-pairs.json`.
4. **Genera y comprueba**: `npm run tokens && npm run check`.
5. **Documenta**: entrada en `CHANGELOG.md`. Renombrar o borrar un token rompe pantallas: es un cambio mayor y necesita un ADR.
