# Tiko Design System

Sistema de diseño de **Tiko**, una app de **iOS** para guardar tickets de compra, avisar del fin de la garantía y ofrecer seguros y accesorios de marcas reales. Los textos de la interfaz van en **español de España**, en tono cercano y breve (tuteo). También existe en **inglés de EE. UU.** (ADR 0008): si te piden el diseño en inglés, escribe los textos en inglés, con fechas «Mar 12, 2025» y precios en euros «€449.99».

## Cómo se carga

- Estilos: `tiko.css` trae los tokens, el modo oscuro y todas las utilidades semánticas de Tailwind. Las utilidades por defecto de Tailwind (`p-4`, `bg-blue-500`, `text-sm`...) **no existen**.
- Idioma de los textos internos de los componentes (etiquetas accesibles, «Cancelar», meses del DatePicker): envuelve la pantalla en `<IdiomaProvider idioma="en">` para inglés. Sin él, español.
- Modo de color: pon `data-theme="light"` o `data-theme="dark"` en un contenedor (o en `<html>`). Sin atributo, claro.
- Iconos: `lucide-react`, tamaño con `size-icon-sm|md|lg`.
- Diseña a tamaño de iPhone (390 × 844). Las zonas seguras se aplican con `pt-safe-top`, `pb-safe-bottom` y `px-safe`; NavigationBar y TabBar ya las llevan.

## Reglas (no se negocian)

1. **Solo tokens.** Nada de colores sueltos (`#fff`, `rgb()`), valores arbitrarios (`p-[13px]`) ni estilos en línea. Todo sale de una utilidad semántica.
2. **Componentes antes que HTML.** Si existe un componente (Button, List, Card, TextField...), úsalo en lugar de `<button>`, `<input>` o un `<div>` con estilos. El aspecto se cambia con sus props (`variant`, `size`), nunca con clases añadidas.
3. **Si falta un componente, dilo.** No improvises uno con divs: indica qué componente haría falta.
4. **Accesibilidad WCAG 2.2 AA.** Área de toque mínima de 44 px (`min-h-touch-min`), etiqueta accesible en todo control (`label` o `aria-label`), foco visible.
5. **Aspecto iOS (HIG).** Fondo de pantalla `bg-surface-subtle` con listas agrupadas y tarjetas `bg-surface-raised`; barra de navegación arriba, TabBar flotante abajo; hojas (BottomSheet, ActionSheet) para acciones secundarias; Alert para confirmar acciones destructivas.

## De token a utilidad

| Grupo | Ejemplos de utilidad |
| --- | --- |
| Superficies | `bg-surface-default`, `bg-surface-subtle`, `bg-surface-raised`, `bg-surface-brand-subtle` |
| Texto | `text-content-default`, `text-content-muted`, `text-content-brand`, `text-content-danger`, `text-content-success` |
| Bordes | `border-line-default`, `border-line-input` |
| Avisos | `bg-feedback-success-surface` + `text-feedback-success-content` (también info, warning, danger, neutral) |
| Espaciado interior | `p-inset-xs|sm|md|lg|xl`, `px-screen-gutter` (margen lateral de pantalla) |
| Espaciado vertical | `gap-stack-xs|sm|md|lg|xl` |
| Espaciado horizontal | `gap-inline-xs|sm|md|lg` |
| Tamaños | `h-control-sm|md|lg`, `size-icon-sm|md|lg`, `min-h-touch-min`, `pb-screen-tab-bar-clearance` |
| Radios | `rounded-container`, `rounded-control`, `rounded-sheet`, `rounded-pill`, `rounded-tag` |
| Tipografía | `text-large-title`, `text-title-lg|md|sm`, `text-body`, `text-body-sm`, `text-label`, `text-footnote`, `text-caption` |
| Sombras | `shadow-raised`, `shadow-floating`, `shadow-overlay` |
| Material translúcido | `backdrop-blur-material` |

## Receta de una pantalla

```jsx
<div data-theme="light" className="flex min-h-screen flex-col bg-surface-subtle">
  <NavigationBar title="Mis compras" />
  <main className="flex flex-1 flex-col gap-stack-lg px-screen-gutter pb-screen-tab-bar-clearance">
    {/* List agrupada, Card, Banner... */}
  </main>
  <TabBar items={[/* Compras, Avisos, Perfil */]} value="compras" />
</div>
```

Las pantallas de referencia de Tiko (escanear ticket, mis compras, detalle con garantía, oferta de seguro...) están en el Storybook: https://rubolacarcel.github.io/tiko-design-system/
