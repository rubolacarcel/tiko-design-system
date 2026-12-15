# Notas para /design-sync

- La librería se compila con `npm run build` (scripts/build-lib.mjs): `dist/index.js` (ESM, dependencias fuera), `dist/index.d.ts` y `dist/tiko.css`. Usa `--entry dist/index.js`: en su propio repositorio `node_modules/tiko-design-system` no existe.
- `dist/tiko.css` ya incluye una lista segura con TODAS las utilidades semánticas (derivadas del bloque `@theme` de `src/styles/tokens.css`) y utilidades de maquetación habituales. Si una pantalla de Claude Design sale sin estilo en algún punto, amplía la lista `layout` de scripts/build-lib.mjs, no el CSS generado.
- Fuente: SF Pro del sistema con Inter Variable de respaldo; los .woff2 de Inter se copian a `dist/files/`.
- Modo oscuro: atributo `data-theme="dark"`. El decorador de `.storybook/preview.tsx` lo pone y envuelve la historia con `bg-surface-default p-inset-md`.
- Solo se sincronizan los componentes (`Componentes/*`). Pantallas, flujos y fundamentos se excluyen en `titleMap`: no son exportaciones del paquete.
- BottomSheet, ActionSheet, Alert y DatePicker se abren en un portal (Radix Dialog / AlertDialog): probablemente necesiten `cardMode: "single"`.
- `IPhoneFrame` (src/foundations) no se exporta: es solo para Storybook.
- BrandLogo usa `./logos/allianz.png` (de `.storybook/public/`) en sus historias; fuera de Storybook muestra las iniciales si la imagen no carga.
- TypeScript 6 (Storybook 11 no lee props con TS 7). No uses `baseUrl` en tsconfig.
