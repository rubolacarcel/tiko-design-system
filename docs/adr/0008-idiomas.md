# ADR 0008: Tiko en español e inglés; los textos viven en diccionarios

- Estado: propuesto (pendiente de que Ruben fusione el PR)
- Fecha: 2026-12-15

## Contexto

Las pantallas, el prototipo y los ejemplos de los componentes estaban escritos en español, con los textos directamente en el código. El caso de estudio del portfolio de Ruben está en inglés y necesita las mismas pantallas en inglés, sin perder el español, que sigue siendo el idioma de origen de Tiko.

## Decisión

1. **Dos idiomas: `es` (origen) y `en`.** El idioma lo fija `IdiomaProvider`; sin él, todo sale en español.
2. **Ningún texto se escribe tal cual en una pantalla o un flujo.** Cada pantalla tiene su `textos.ts` con un diccionario `{ es, en }` declarado con `defineTextos` (TypeScript avisa si al inglés le falta o le sobra una clave) y lo lee con `useTextos`. Los datos de ejemplo que cambian con el idioma (nombres de producto genéricos, estados) también van ahí.
3. **Fechas y precios se guardan sin formato** (fecha ISO `AAAA-MM-DD`, importe en euros) y se formatean con `useFormato()`: `es-ES` («12 mar 2025», «449,99 €») y `en-US` («Mar 12, 2025», «€449.99»). La moneda es siempre el euro: Tiko es una app para España.
4. **Los componentes traducen sus textos internos** (etiquetas accesibles, «Cancelar», meses del DatePicker, ayudas de la cámara) con el mismo sistema. Sus props de texto siguen mandando cuando se pasan.
5. **`src/i18n` se exporta desde `src/index.ts`** y las pantallas lo pueden importar como un componente más. La validación de pantallas (`validar_pantalla`, `npm run check`) rechaza los textos sueltos en JSX y en props de texto; `npm run check` aplica lo mismo a los flujos.
6. **Storybook tiene un selector de idioma** en la barra (como el de modo claro u oscuro). Las historias de componentes escriben sus ejemplos con `t("español", "English")` y traducen los args de texto con `parameters.en`.

## Consecuencias

- Una pantalla nueva necesita su `textos.ts` con los dos idiomas desde el principio; el MCP lo pide en sus reglas.
- Los textos se pueden revisar por pantalla en un solo archivo, sin leer el código.
- El inglés es de EE. UU. (fechas y orden de las ruedas del DatePicker: mes, día, año), con precios en euros.
- Lo que no es texto de interfaz (descripciones de Storybook, documentación, contratos) sigue en español.
