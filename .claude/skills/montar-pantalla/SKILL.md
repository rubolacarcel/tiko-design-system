---
name: montar-pantalla
description: Monta una pantalla de la app Tiko usando solo componentes stable a través del servidor MCP del sistema. Úsalo cuando pidan una pantalla, un flujo o una vista nueva de Tiko.
---

# Montar una pantalla

Una pantalla no crea nada: combina componentes `stable` y maqueta con utilidades semánticas. Si algo falta, se para y se pide.

## Pasos

1. **Reglas**: llama a `reglas_de_pantalla` del servidor MCP `tiko`.
2. **Piezas**: `listar_componentes` y, para cada componente que vayas a usar, `ver_componente`. Respeta sus props, valores y notas de accesibilidad.
3. **Maquetación**: `buscar_tokens` para separaciones (`gap-stack-*`), márgenes de pantalla (`px-screen-gutter`), textos (`text-title-sm`, `text-content-muted`) y fondos.
4. **Textos**: `src/screens/<id>/textos.ts` con `defineTextos({ es: {…}, en: {…} })` (ADR 0008). Todo texto de la pantalla va ahí, en español y en inglés; fechas en ISO y precios en euros, sin formato.
5. **Código**: `src/screens/<id>/<Nombre>.tsx`. Importa solo desde `"../../index"`, `react`, `lucide-react` y `./textos`. Lee los textos con `useTextos(textos)` y formatea fechas y precios con `useFormato()`. Si hay hojas o alertas, acepta una prop `container` para que se abran dentro del marco del iPhone.
6. **Historia**: `src/screens/<id>/<Nombre>.stories.tsx` con título `Pantallas/<n>. <Nombre>` y la pantalla dentro de `IPhoneFrame`.
7. **Validar**: `validar_pantalla` con el código completo hasta cero problemas.
8. **Brief**: añade la pantalla a `evals/pantallas.json` con los componentes que usa.
9. **Comprobar**: `npm run verify` (incluye `npm run evals`). Revisa la historia en claro y en oscuro, y en español y en inglés (selector de idioma de Storybook): que nada se corte.

## Si falta algo

Llama a `pedir_componente`, entrega la petición a la persona y para. No sustituyas el componente por HTML a mano, por otro componente forzado ni por clases sueltas.
