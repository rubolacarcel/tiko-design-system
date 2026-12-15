# Reglas de accesibilidad (WCAG 2.2 AA)

1. Contraste: texto normal 4.5:1, texto grande e iconos o bordes de controles 3:1. Se comprueba en `quality/contrast-pairs.json` en los dos modos.
2. Área de toque: 44 × 44 px mínimo en móvil (`size.touch.min`). Los controles pequeños (checkbox, switch) amplían el área con la fila de la etiqueta.
3. Foco visible en todo elemento interactivo, con `outline` de 2 px y el token de foco del componente.
4. Todo control tiene etiqueta accesible: `label` visible o, si solo hay icono, `aria-label`. El placeholder no es una etiqueta.
5. Errores: `aria-invalid` y mensaje unido con `aria-describedby`.
6. El color nunca es la única forma de transmitir información.
7. Storybook ejecuta axe (addon a11y) en cada historia; un fallo es un error, no un aviso.
