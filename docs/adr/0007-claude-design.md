# ADR 0007: El sistema se lleva a Claude Design con /design-sync

- Estado: propuesto (pendiente de que Ruben fusione el PR)
- Fecha: 2026-12-15

## Contexto

Ruben quiere diseñar pantallas de Tiko de forma visual en Claude Design (decidido al empezar: Claude Design en lugar de Figma). Claude Design puede trabajar con un sistema de diseño propio: el comando `/design-sync` de Claude Code compila los componentes React reales, comprueba cada vista previa contra Storybook y los publica en claude.ai como un artefacto «Design System». A partir de ahí, el agente de Claude Design monta los diseños con estos componentes y no con unos genéricos.

`/design-sync` solo publica desde una sesión de Claude Code en el ordenador de la persona (no desde la nube ni por control remoto), porque actúa en su nombre.

## Decisión

1. **El repositorio se compila como librería** (`npm run build`, `scripts/build-lib.mjs`): `dist/index.js`, `dist/index.d.ts` y `dist/tiko.css`. `dist/` es generado y no se sube.
2. **`dist/tiko.css` lleva todas las utilidades semánticas**, no solo las que usa el código, porque Claude Design escribe pantallas nuevas. La lista sale del bloque `@theme` de `tokens.css`, así que crece sola con cada token.
3. **Configuración en `.design-sync/`**: `config.json` (cómo compilar, qué historias son componentes), `conventions.md` (reglas que lee el agente de Claude Design: solo tokens, componentes antes que HTML, iOS, AA) y `NOTES.md` (peculiaridades para la siguiente sincronización). Se suben al repositorio.
4. **Solo se sincronizan componentes.** Pantallas, flujos y fundamentos se excluyen: no son exportaciones del paquete.
5. **El repositorio sigue siendo la fuente de verdad** (ADR 0001). El sistema en Claude Design es una copia de solo lectura: para cambiarlo se cambia el código, se fusiona y se vuelve a ejecutar `/design-sync`.

## Consecuencias

- Todo lo que exporta `src/index.ts` llega a Claude Design, también un componente en `draft`. Antes de sincronizar, comprobar que lo exportado está en `stable` (hoy lo está todo).
- La primera sincronización es larga (verifica cada componente contra Storybook) y gasta bastante uso del plan; las siguientes solo repasan lo que ha cambiado.
- Lo que se diseña en Claude Design no vuelve solo al repositorio: una pantalla que guste se monta en `src/screens/` con el servidor MCP, como siempre.
