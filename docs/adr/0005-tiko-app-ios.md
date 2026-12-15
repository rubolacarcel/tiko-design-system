# ADR 0005: Tiko es una app de iOS

- Estado: aceptado (Ruben, 2026-12-15)
- Fecha: 2026-12-15

## Contexto

Tiko se diseñó como app móvil genérica. Ruben decide que sea una app de iOS. Sigue siendo un prototipo web en React (ADR 0003), pero con el aspecto y el comportamiento de iOS según las Human Interface Guidelines de Apple.

## Decisión

1. **Tipografía**: fuente del sistema (SF Pro en iPhone y Mac). Inter queda como alternativa en Windows y Android. La escala sigue Dynamic Type en su tamaño por defecto (11, 12, 13, 15, 16, 17, 20, 22, 28 y 34 pt). Nuevos estilos `large-title`, `footnote` y `caption-sm`.
2. **Colores**: grises de sistema de iOS (`color.gray.*`), fondo agrupado `#F2F2F7` en claro y negro puro en oscuro, con tarjetas y celdas `#1C1C1E`. El azul de Tiko (`color.cobalt.500`, #3c66fb, elegido por Ruben) hace de *tint*: botones principales, enlaces, foco y pestaña seleccionada. Sustituye al teal anterior. WCAG AA sigue siendo obligatorio: donde el gris de Apple no llega a 4.5:1 (texto secundario, pestañas sin seleccionar) se usa su variante accesible.
3. **Modo oscuro**: en oscuro las sombras no se ven, así que las superficies elevadas llevan un contorno fino (`color.line.raised`) y se separan del fondo por color, como en iOS.
4. **Materiales**: las barras usan un fondo translúcido (`color.surface.bar`) con desenfoque. Se añade el grupo semántico `blur` (`blur.material` → `backdrop-blur-material`).
5. **Zonas seguras**: no son tokens, son valores del dispositivo. `global.css` expone `--safe-area-*` (con `env(safe-area-inset-*)`) y las utilidades `pt-safe-top`, `pb-safe-bottom` y `px-safe`. Storybook usa `viewport-fit=cover` y un marco de iPhone que simula las zonas.
6. **Áreas de toque**: 44 × 44 pt mínimo (ya estaba en `size.touch.min`). Barras: navegación 44 pt y pestañas 48 pt (49 en iOS, ajustado a la escala de 4).
7. **Componentes de iOS**: se crean, por este orden, barra de navegación, barra de pestañas, lista agrupada, hoja inferior y action sheet, control segmentado, buscador, alerta, banner y vista de cámara.

## Consecuencias

- Los colores y tamaños de texto de todos los componentes cambian a la vez, porque vienen de los tokens semánticos.
- En Windows el prototipo se ve con Inter, no con SF Pro. Para capturas del portfolio, usar un Mac o un iPhone.
- Las pantallas se prueban dentro del marco de iPhone de Storybook (`src/foundations/IPhoneFrame.tsx`).
