# Reglas de tokens

1. Formato W3C DTCG 2025.10: cada token tiene `$value` y `$type` (propio o heredado del grupo). Colores como objeto `{ colorSpace, components, hex }`; dimensiones como `{ value, unit }`.
2. Tres capas:
   - **Primitivos** (`tokens/primitives.json`): valores en bruto, nombres sin significado (`color.cobalt.500`, `space.4`). Nadie los usa salvo los semánticos.
   - **Semánticos** (`tokens/semantic.*.json`): nombre de uso (`color.content.danger`). Siempre son una referencia a un primitivo. Siempre llevan `$description` que diga cuándo usarlo.
   - **De componente** (`tokens/component/<id>.json`): `button.primary.bg`. Siempre referencia a un semántico del mismo tipo. Viven en el archivo con el nombre del componente.
3. El modo oscuro (`semantic.dark.json`) solo redefine colores que ya existen en el modo claro.
4. Grupos semánticos permitidos: `color`, `space`, `size`, `radius`, `typography`, `fontFamily`, `elevation`, `motion`, `opacity`, `breakpoint`, `container`, `blur` (ADR 0005). Un grupo nuevo necesita un ADR (y su regla en `scripts/lib/tokens.mjs`).
5. Espaciado en pasos de 4 px. Si un diseño pide un valor fuera de la escala, se ajusta al paso más cercano; no se añade un primitivo sin aprobación.
6. Si añades un color de texto o de fondo, añade sus pares a `quality/contrast-pairs.json`.
7. Antes de crear un token, busca uno existente que signifique lo mismo. Dos tokens con el mismo significado es deuda.
