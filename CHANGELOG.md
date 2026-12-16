# Changelog

Todos los cambios del sistema. Versionado semántico: un cambio que rompe pantallas sube la versión mayor.

## [0.25.0] - 2026-12-16

### Añadido
- EmptyState 1.0.0 (componente nuevo, pasado a stable con la aprobación de Ruben): el estado vacío de iOS (ContentUnavailableView). Icono en un círculo de color de 80 px, título, mensaje y uno o dos botones apilados. Tonos brand (primera vez), success (todo hecho) y neutral (sin resultados). Tokens semánticos `size.medallion` (80 px) y `size.icon.xl` (40 px); tokens de componente `empty-state.*`; par de contraste `content.muted` sobre `feedback.neutral-surface`.
- Mis compras, primera vez (petición de Ruben): sin ninguna compra guardada, la pantalla enseña «Aún no tienes tickets» con «Escanear ticket» y «Añadir pedido online», sin buscador ni filtro. Prop `vacia` (y `onScan`, `onImport`). Historia «Primera vez (vacía)».
- Avisos, primera vez (petición de Ruben): «Aún no tienes avisos», que explica que se avisa 30 y 7 días antes de que caduque la garantía, con «Añadir ticket» y «Elegir qué avisar» (abre la hoja de ajustes). Props `vacia` y `onAdd`. Historia «Primera vez (vacía)».

### Cambiado
- Avisos: «Estás al día» (filtro «Sin leer» vacío) y Mis compras «Sin resultados» (búsqueda sin coincidencias) usan EmptyState en lugar de texto maquetado a mano.

## [0.24.0] - 2026-12-15

### Añadido
- Pantalla 15, «Bienvenida» (onboarding): lo primero que se ve al abrir Tiko por primera vez. Cuatro páginas que se pasan deslizando o con «Continuar», cada una con una ilustración hecha con piezas reales de la app: «Tus tickets, a mano» (ticket detectado), «Garantías bajo control» (lista con el tiempo que queda), «Te avisamos a tiempo» (dos avisos) y «Protege lo que compras» (seguro de Allianz y accesorios). En la tercera, «Activar avisos» pide permiso con la alerta del sistema de iOS. «Saltar» arriba a la derecha; el título y el texto no saltan al cambiar de página. Montada solo con componentes stable; brief en `evals/pantallas.json`.
- PageControl 1.0.0 (componente nuevo, pasado a stable con la aprobación de Ruben): los puntos de paginación de iOS (UIPageControl). Un solo control de 44 px de alto: tocar a la izquierda del punto actual retrocede y a la derecha avanza; con teclado, flechas, Inicio y Fin; VoiceOver lo anuncia como «Página 2 de 4». Tokens de componente `page-control.*`.
- Prototipo: el flujo empieza ahora con la bienvenida, como la primera vez que abres la app; «Empezar» o «Saltar» llevan a Mis compras. Historia nueva «Sin bienvenida» que empieza directamente en Mis compras.
- Perfil: fila «Cómo funciona Tiko» en Ayuda, que en el prototipo vuelve a abrir la bienvenida.

## [0.23.0] - 2026-12-15

### Añadido
- Pantalla 14, «Perfil» (la cuarta pestaña de la barra de abajo): avatar con iniciales, nombre, correo y «En Tiko desde», botón «Editar perfil» y resumen en tres bloques (tickets, en garantía, seguros) con el mismo ritmo que el resumen de Garantías. Debajo, ajustes agrupados como en Ajustes de iOS, con iconos de color: «Tus tickets» (importar del correo, copia en iCloud, exportar), «Seguros y pagos», «Preferencias» (avisos, idioma, apariencia, Face ID) y «Ayuda». «Apariencia» abre una hoja de acciones (Automática, Clara, Oscura) y «Cerrar sesión» pide confirmación con una alerta. Montada solo con componentes stable; brief en `evals/pantallas.json`.
- Prototipo: la pestaña «Perfil» ya funciona en el flujo, con el resumen calculado a partir de lo que llevas guardado y asegurado. La fila «Avisos» del perfil lleva a la pestaña de avisos.
- Avatar 1.0.0 (componente nuevo, pasado a stable con la aprobación de Ruben): foto o iniciales de una persona en círculo, tamaños sm (32), md (44), lg (64) y xl (80). Tokens semánticos `size.avatar.*` y de componente `avatar.*`.
- List 1.5.0: `ListItem` acepta `icon` e `iconTone` (blue, sky, green, orange, red, violet, gray) para el cuadrado de color de 28 px con símbolo blanco de Ajustes de iOS. Tokens semánticos `color.tile.*`, `size.tile` y `radius.tile`; tokens de componente `list.tile.*`; siete pares de contraste nuevos (símbolo blanco sobre cada tono, 3:1). Historia «Iconos de color» en Storybook.

### Corregido
- Compras, Garantías, Avisos y Perfil: el final de la lista quedaba tapado por la barra de pestañas, porque el hueco reservado no contaba la zona segura de abajo. El contenedor que hace scroll añade ahora `pb-safe-bottom`.

## [0.22.0] - 2026-12-15

### Cambiado
- Pantalla 7, «Avisos», rediseñada como bandeja de iOS: los avisos (garantía que caduca, oferta de seguro, ticket guardado, accesorio, pedido online, garantía terminada) se agrupan en «Hoy», «Esta semana» y «Anteriores», con el logo de la marca, la hora a la derecha del título, un mensaje de hasta dos líneas y un punto azul en los no leídos. Un control segmentado filtra «Todos / Sin leer (n)», con estado vacío «Estás al día». Al abrir un aviso se marca como leído y el contador de la pestaña baja.
- Los ajustes de qué avisar pasan a una hoja inferior (botón de ajustes de la barra de navegación), con un interruptor nuevo para «Tickets guardados». Se quita el Banner, que repetía el primer aviso.
- Prototipo: desde Avisos se abre la compra o la oferta de seguro, y «Atrás» vuelve a Avisos. Props nuevas `onOffer` y `container` en Avisos.

### Añadido
- List 1.4.0: `ListItem` acepta `meta` (dato pequeño en la línea del título, como la hora), `unread` (punto de no leído y «Sin leer» para lectores de pantalla) y `subtitleLines={2}` (mensaje en dos líneas con «…»). Historia «Avisos» en Storybook.
- Switch 1.2.0 (petición de Ruben): interruptor de iOS 26. Pista de 64×28 y bola en cápsula de 40×24 (antes 52×32 con bola redonda), verde al encenderse como en iOS. Token semántico nuevo `color.action.toggle-on` (green.500, el verde más cercano al de iOS que cumple 3:1 sobre el fondo) y `size.toggle.thumb-width`; cambian `size.toggle.*` y el token de componente `switch.track-bg-on`. Token de componente nuevo `switch.thumb-width`.
- Token semántico `size.indicator` (8 px) y tokens de componente `list.meta-gap`, `list.unread` y `list.unread-size`. Par de contraste `action.primary` sobre `surface.raised` (3:1).

## [0.21.0] - 2026-12-15

### Cambiado (revisión de Ruben)
- Garantías: la tarjeta de resumen deja los divisores y usa tres bloques iguales (número arriba, etiqueta abajo) con el mismo ritmo de espacios: 16 px de relleno y entre bloques de contenido, 8 px entre recuentos, 4 px dentro de cada texto. «Caducan pronto» pasa a «Por caducar» para que quepa.
- Garantías: el logo de Allianz del aviso y los logos de las tiendas en las listas pasan a tamaño mediano.
- Garantías: el aviso de Allianz ya no se puede cerrar (decisión de Ruben): desaparece solo al contratar el seguro o cuando termina la garantía.
- Garantías: los meses que quedan en «En garantía» van en un chip verde, igual que los días de «Caducan pronto».
- List 1.3.0: en filas con subtítulo, el dato de la derecha («14 meses») usa 13 px, como el subtítulo, y el título y el subtítulo se cortan con «…» en una línea para que todas las filas midan lo mismo (idea de Ruben).

## [0.20.0] - 2026-12-15

### Añadido
- Pantalla 13, «Garantías» (la pestaña de la barra de abajo): valor que cubren las garantías y recuento (activas, caducan pronto, caducadas), aviso de Allianz para la que está a punto de caducar, y listas de las que caducan pronto, las que siguen en garantía (con los meses que quedan) y las caducadas. Montada solo con componentes stable a través del servidor MCP; brief en `evals/pantallas.json`.
- Prototipo navegable: la barra de pestañas ya funciona en «Compras», «Garantías» y «Avisos». Desde Garantías se abre cualquier compra o la oferta de seguro, y «Atrás» vuelve a Garantías.
- Props nuevas: `onTab` en MisCompras y Avisos, `backLabel` en DetalleCompra.
- Token semántico `space.inset.row` (12 px): relleno vertical de las filas de lista con dos líneas.
- Tokens de componente `list.text-gap`, `banner.text-gap` y `banner.action-padding-bottom`.

### Cambiado (revisión de Ruben)
- List 1.2.0: las filas con subtítulo respiran más (12 px arriba y abajo, 4 px entre líneas) y usan un título más pequeño (15 px) con subtítulo de 13 px, como en iOS. Las filas de una línea no cambian.
- Banner 1.2.0: la acción va debajo del texto, alineada con él, y el relleno pasa a 16 px; el texto ya no se aprieta contra el botón.
- Tarjeta de resumen de Garantías: cifra con «En 7 compras con garantía», separador y tres recuentos centrados con divisores.

### Corregido
- Detalle del Garmin en el prototipo: quedan 2 años y 6 meses de garantía (decía 1 año y 6 meses).

## [0.19.0] - 2026-12-15

### Añadido
- Button 1.2.0 con los estilos de botón de iOS 26 (HIG): `primary` = Filled, `secondary` = Tinted, `ghost` = Plain y dos variantes nuevas, `gray` (Gray: fondo gris de sistema y texto azul) y `glass` (Glass: material Liquid Glass, para usar sobre imágenes o la cámara).
- Token semántico `size.control.xl` (52 px) para el botón grande de iOS.
- Historia «Estilos de iOS» con los seis estilos en tamaño grande y pequeño.

### Cambiado
- Button `lg` pasa de 48 a 52 px (large de iOS, 50 pt) y `sm` usa la etiqueta de 15 px, como el small de iOS.

## [0.18.1] - 2026-12-15

### Cambiado
- Logos que ha pasado Ruben: Amazon, El Corte Inglés, Decathlon (emblema), Xiaomi y Apple (estos dos sustituyen a los SVG de Simple Icons). Ya todas las tiendas de la demo tienen logo.
- Mis compras y el prototipo: compra nueva en Decathlon (Garmin Forerunner 265). PcComponentes desaparece de la demo: el SSD de Accesorios se compra en Amazon.

## [0.18.0] - 2026-12-15

Pase de refinado visual: los componentes se ven más finos y modernos, en la línea de iOS 26. Casi todo sale de los tokens, así que las 12 pantallas cambian sin tocarlas.

### Añadido
- Primitivos (necesitan aprobación): `color.hairline.light` (separador translúcido de iOS, #3c3c43 al 16 %), `space.7` (28), `space.13` (52), `radius.5` (20), `radius.8` (32), `font.letterSpacing.tighter` (-0.04rem) y `font.letterSpacing.snug` (-0.0125rem).
- Semánticos: `color.action.tinted` y `color.action.tinted-hover` (fondo azul suave para acciones secundarias, con sus pares de contraste), `typography.label-sm` (15 px, medium, para etiquetas de formulario) y `size.toggle.thumb-travel`.
- Token de componente `switch.thumb-travel`.

### Cambiado
- Separadores (`color.line.default` en claro): de gris opaco a línea translúcida, mucho más fina. Afecta a listas, barra de navegación, tarjeta outlined, logos, alertas y action sheets.
- Radios: controles 8 → 12 px, contenedores (tarjetas, listas, alertas, banners) 16 → 20 px, hojas 24 → 32 px.
- Sombras más suaves y difusas en los tres niveles de elevación.
- Tipografía: interletrado negativo en títulos (más en los grandes) y en texto de lectura, como SF Pro.
- Button 1.1.0: forma de cápsula; `secondary` pasa a ser teñido (texto azul sobre azul suave) en lugar de gris.
- SegmentedControl 1.1.0 y SearchField 1.2.0: forma de cápsula.
- TextField 1.1.0 y DatePicker 1.2.0: campo de 48 px y etiqueta más ligera (`label-sm`).
- Switch 1.1.0: tamaño de iOS (52 × 32) y etiqueta en peso normal. Checkbox 1.1.0: etiqueta en peso normal.
- BrandLogo 1.1.0: las iniciales sin logo van en azul sobre azul suave y con letra más fina.
- List 1.1.0: filas de 52 px como mínimo (`size.row.min`, nuevo), con más aire arriba y abajo.
- Iconos de lucide-react con trazo de 1,6 en lugar de 2 (`global.css`), más cerca de SF Symbols.
- Pantallas: logos reales de MediaMarkt, Apple, Xiaomi, Fnac, Sony y Samsung (SVG de Simple Icons, CC0) en Mis compras, Detalle, Ticket original, Avisos y Accesorios. Amazon, El Corte Inglés y PcComponentes siguen con iniciales.
- TabBar 1.2.0: material Liquid Glass. Fondo más translúcido (`color.surface.glass`), desenfoque más fuerte (`blur.glass`), borde luminoso (`color.line.glass`), brillo interior (`elevation.glass`) y pestaña activa como píldora de cristal (`color.action.glass-selected`). Primitivos nuevos: `color.glass.*`, `shadow.glass` y `blur.30`.

## [0.17.0] - 2026-12-15

### Añadido
- Tiko en inglés (ADR 0008). Selector «Idioma» (ES/EN) en la barra de Storybook que cambia las pantallas, el prototipo navegable y los textos de ejemplo de los componentes.
- `src/i18n`: `IdiomaProvider`, `useIdioma`, `defineTextos`, `useTextos` y `useFormato` (fechas `es-ES` / `en-US`, precios en euros). Se exporta desde `src/index.ts`.
- Cada pantalla y el flujo tienen su `textos.ts` con los dos idiomas. Ticket de cámara de ejemplo en inglés (`.storybook/public/demo/ticket-camara-en.svg`).
- Validación de pantallas: rechaza textos sueltos (JSX y props de texto); `npm run check` lo aplica también a los flujos. Trampa nueva `evals/trampas/texto-suelto.tsx`.

### Cambiado
- Spinner, SearchField, ActionSheet, TabBar, BottomSheet, Banner, NavigationBar, CameraScanner y DatePicker 1.1.0: sus textos internos siguen el idioma. DatePicker en inglés ordena las ruedas mes, día, año y `formatDate` acepta el idioma.
- Pantallas: fechas en ISO y precios en euros, formateados según el idioma. Las compras se identifican por un id estable (`onOpen`, `onOpenCompra`, `ocultar`) en lugar de por su nombre. `useComprasDeEjemplo()` sustituye a las constantes `ps5`, `smartBand` y `redmiBuds`.
- Reglas del MCP, skill `montar-pantalla`, AGENTS.md y `.design-sync/conventions.md` explican los textos en dos idiomas.

### Corregido
- Avisos: las fechas de AirPods Pro y de la freidora coinciden ahora con las de Mis compras.

## [0.16.0] - 2026-12-15

### Añadido
- Preparado para Claude Design (ADR 0007): `npm run build` compila la librería en `dist/` (`index.js`, tipos en `index.d.ts` y `tiko.css` con tokens, modo oscuro, fuente Inter y todas las utilidades semánticas).
- `.design-sync/`: configuración de `/design-sync`, reglas para el agente de Claude Design (`conventions.md`) y notas para la sincronización.
- Guía paso a paso en `docs/claude-design.md`.

### Cambiado
- `npm run verify` (y la CI) compila también la librería.

## [0.15.0] - 2026-12-15

### Añadido
- Pedidos con varios artículos: en «Revisar datos detectados» se eligen los artículos del pedido que se quieren guardar (`articulos`), y cada uno se convierte en una compra aparte con su propia garantía. El botón dice cuántas se guardan. `onSave` recibe los artículos elegidos.
- Detalle con garantía: «En el mismo pedido» enlaza con las fichas de los otros artículos (`compra.pedido.otrosArticulos`, `onOpenCompra`).
- Ticket original: con `articulos`, la factura enseña todos los artículos del pedido.
- Compra de ejemplo `redmiBuds`, del mismo pedido que `smartBand`. Historias nuevas en Pantallas («Pedido online con varios artículos» y «con un artículo») y rama online del prototipo con los dos artículos.

### Corregido
- ActionSheet 1.0.1: el título y el mensaje pasan de texto secundario a principal (`action-sheet.title-fg` → `color.content.default`). Sobre el material translúcido con el velo detrás, el gris se quedaba en 4,2:1, por debajo de AA. «Añadir ticket» vuelve a enseñar su título y la pregunta «¿Cómo tienes el ticket?».
- DatePicker 1.0.1: quita `aria-required` del botón del campo (no está permitido en un botón; axe lo marcaba). Si es obligatorio, la etiqueta lo dice al lector de pantalla («obligatorio»).

## [0.14.0] - 2026-12-15

### Cambiado
- DatePicker pasa de `draft` a `stable` (aprobado por Ruben). Contrato a 1.0.0.
- Revisar datos detectados: «Fecha de compra» usa DatePicker (ruedas de iOS) en vez del calendario del navegador, en papel y online. Nueva prop `container` para abrir el selector dentro del iPhone.

## [0.13.0] - 2026-12-15

### Añadido
- Tickets online: al pulsar + en Mis compras, una hoja pregunta si es un ticket en papel (cámara) o la captura o el PDF de un pedido online (pantalla 12, `src/screens/anadir-ticket/`).
- Revisar datos detectados (`origen="online"`): número de pedido, número de factura y contacto de la tienda.
- Detalle con garantía: si la compra viene de un pedido online (`compra.pedido`), enseña sus datos y «Reclamar a la tienda» con correo (asunto y cuerpo con pedido y factura ya puestos) y teléfono.
- Ticket original: con pedido online pasa a «Factura del pedido», con número de pedido y de factura.
- Pantallas (Storybook → Pantallas) con sus variantes para tickets online: «Revisar datos detectados» y «Detalle con garantía» tienen historias «Ticket en papel» y «Pedido online»; «Ticket original» tiene «Factura del pedido online»; en «Mis compras», + abre la hoja para elegir papel u online. El detalle tiene también «Con seguro contratado».
- `smartBand`: compra de ejemplo con pedido online, exportada junto a `ps5` en `DetalleCompra.tsx` (la usan las historias y el flujo).
- Flujo del happy path: reutiliza esas pantallas para la rama online de principio a fin (Xiaomi Smart Band 9, datos inventados).

### Cambiado
- Mis compras: `ocultar` (lista de compras que aún no se enseñan) sustituye a `conNuevaCompra`.

## [0.12.0] - 2026-12-15

### Añadido
- Flujo del happy path: desde «Mis compras» se puede abrir cualquier compra guardada y ver su detalle (garantía, ticket original y seguro). También se puede asegurar cualquiera de ellas, y al volver a la lista la PS5 recién añadida ya aparece. Datos de las compras de la demo en `src/flows/happy-path/compras.ts`.
- Pantalla 11, ticket original (`src/screens/ver-ticket/`): hoja con los datos del ticket y descargar PDF.

### Cambiado
- Detalle con garantía: recibe la compra que enseña (`compra`) y `onTicket`; sin oferta (compra sin garantía) no enseña la tarjeta de Allianz.
- Oferta de seguro, pagar seguro y seguro contratado: reciben para qué es el seguro (`para`), para servir a cualquier compra. La confirmación dice «Seguro activado».

## [0.11.0] - 2026-12-15

### Añadido
- DatePicker (`draft`): campo de fecha con el selector de ruedas de iOS. Al tocarlo sube una hoja con día, mes y año, Cancelar y OK, en vez del calendario del navegador. Basado en Radix Dialog; cada rueda es un listbox que se maneja con el dedo, la rueda del ratón o las flechas. Tokens `date-picker.*` y utilidad `scrollbar-none`.

## [0.10.1] - 2026-12-15

### Corregido
- Flujo del happy path: las pantallas no se podían desplazar dentro del iPhone, así que en «Revisar datos detectados» el botón «Guardar ticket» quedaba oculto y no se podía seguir. Ahora cada pantalla hace scroll dentro del marco.
- Revisar datos detectados: «Guardar ticket» queda fijo abajo, siempre visible, sin tener que bajar.

## [0.10.0] - 2026-12-15

### Añadido
- Flujo navegable «Añadir ticket y contratar seguro» (Storybook → Flujos): el happy path de Tiko dentro del iPhone, de Mis compras a escanear, revisar, guardar, ver la garantía, elegir el seguro de Allianz, pagar y volver a la compra ya asegurada. Al lado, el paso actual y qué tocar. Código en `src/flows/happy-path/`.
- Pantalla 9, confirmar y pagar seguro (`src/screens/pago-seguro/`): hoja con resumen, tarjeta, aceptar condiciones y pagar.
- Pantalla 10, seguro contratado (`src/screens/seguro-contratado/`): confirmación con el resumen de la póliza.
- Briefs de las dos pantallas nuevas en `evals/pantallas.json`.

### Cambiado
- Mis compras: «Añadir ticket» y las tarjetas avisan a quien las usa (`onAdd`, `onOpen`), y `conNuevaCompra={false}` oculta la PS5 antes de añadirla.
- Detalle con garantía: banner opcional al llegar (`aviso`) y estado asegurado (`asegurado`), que cambia la oferta por los datos del seguro.
- Oferta de seguro: `onContract` recibe la duración elegida y, si se da, el botón no se queda cargando (sigue la hoja de pago).

## [0.9.0] - 2026-12-15

### Añadido
- Las 8 pantallas de Tiko en `src/screens/` (Storybook → Pantallas), montadas por un agente solo a través del servidor MCP: escanear ticket, revisar datos detectados, mis compras, detalle con garantía, oferta de seguro, accesorios recomendados, avisos y compartir ticket. Cero incidencias de axe (WCAG 2.2 AA) en claro y oscuro.
- Evals (`npm run evals`, también en la CI): briefs de las 8 pantallas (`evals/pantallas.json`), 7 pantallas trampa que la validación debe rechazar (`evals/trampas/`) y prueba del servidor MCP.
- Skill `montar-pantalla`.

## [0.8.0] - 2026-12-15

### Añadido
- Servidor MCP propio (`mcp/server.mjs`, `npm run mcp`, `.mcp.json`): los agentes que montan pantallas solo ven componentes `stable` y tokens semánticos. Herramientas: `reglas_de_pantalla`, `listar_componentes`, `ver_componente`, `buscar_tokens`, `validar_pantalla` y `pedir_componente`. ADR 0006.
- Validación de pantallas (`scripts/lib/screen-check.mjs`): solo componentes `stable` importados desde el sistema, sin valores sueltos, sin utilidades que no sean tokens, sin clases de aspecto sobre componentes y sin controles HTML a mano. `npm run check` la aplica a `src/screens/`.

### Cambiado
- Las reglas de valores sueltos pasan de `scripts/check.mjs` a `scripts/lib/system.mjs` para compartirlas.

## [0.7.0] - 2026-12-15

### Cambiado
- Los 18 componentes pasan de `draft` a `stable` (aprobado por Ruben para la v0). Cada contrato sube a la versión 1.0.0. Desde ahora los agentes que montan pantallas ya pueden usarlos.

## [0.6.0] - 2026-12-15

### Añadido
- CameraScanner (`draft`): vista de cámara a pantalla completa para escanear el ticket. Marco que pasa a verde al detectar el ticket, aviso de estado (role=status), flash, galería y disparador de 64 pt. Funciona igual en claro y oscuro porque la cámara siempre es oscura.
- Tokens semánticos `color.media.*` (fondo, texto, controles y detectado sobre la cámara), `size.shutter` y `elevation.spotlight` (oscurece todo menos el marco). Primitivo `shadow.spotlight`.
- Imagen de prueba `demo/ticket-camara.svg` para las historias.
- `IPhoneFrame` acepta `statusBar="light"` para pantallas oscuras como la cámara.

## [0.5.0] - 2026-12-15

### Añadido
- SegmentedControl (`draft`): control segmentado de iOS sobre Radix ToggleGroup. 44 pt de alto por el área de toque mínima.
- SearchField (`draft`): buscador de iOS con lupa y botón para borrar.
- Alert (`draft`): alerta de iOS con uno a tres botones (default, cancel, destructive), sobre Radix AlertDialog.
- Banner (`draft`): aviso flotante con icono, acción y cerrar; role=status o alert.
- Tokens semánticos `color.surface.field`, `color.content.field-muted` y `color.control.segment`.
- Historias con `parameters.iphone` para que el marco de iPhone no herede el decorador de la historia.

## [0.4.0] - 2026-12-15

### Cambiado
- TabBar flotante (petición de Ruben, como Instagram, Slack o N26): cápsula de cristal separada de los bordes, con sombra y contorno, y la pestaña activa en una píldora. Nueva prop `showLabels` para mostrar solo iconos. Va con posición absoluta abajo; el contenido reserva espacio con `pb-screen-tab-bar-clearance` (nuevo token `space.screen.tab-bar-clearance`). `size.bar.tab` pasa a 64 pt. Contrato 0.2.0.
- TabBar: contadores de avisos más finos (aviso de Ruben). Antes heredaban el tamaño del icono y salían grandes y recortados; ahora miden 16 pt, van en la esquina superior derecha del icono, con cifras centradas y un aro del color del fondo (`tab-bar.badge-ring`, `tab-bar.badge-offset-y`).
- Badge: radio de 4 px en lugar de 2 px (petición de Ruben). `radius.tag` apunta a `radius.1`.

### Añadido
- List y ListItem (`draft`): lista agrupada de iOS (como Ajustes) con cabecera, pie, iconos o logos, valor a la derecha, chevron y fila destructiva.
- BottomSheet (`draft`): hoja inferior sobre Radix Dialog, con asa, título, cerrar y contenido libre.
- ActionSheet (`draft`): acciones de iOS con Cancelar aparte, sobre Radix AlertDialog.
- Tokens semánticos `color.surface.scrim`, `size.grabber.width/height` y `space.none` (para pegar elementos fijos a los bordes: `inset-none`).
- Animaciones `animate-sheet-in` y `animate-fade-in` (desactivadas si el sistema pide reducir movimiento).
- `IPhoneFrame` acepta una función como hijo para abrir hojas dentro del marco (`container`).

## [0.3.0] - 2026-12-15

Tiko pasa a ser una app de iOS (ADR 0005). Cambia el aspecto de todos los componentes.

### Añadido
- NavigationBar (`draft`): barra de navegación de iOS con título grande (`large`) o centrado (`inline`), botón atrás y hasta dos acciones (`NavigationBarButton`).
- TabBar (`draft`): barra de pestañas de iOS con contador de avisos.
- Marco de iPhone para Storybook (`IPhoneFrame`) con Dynamic Island, barra de estado y zonas seguras simuladas.
- Zonas seguras: variables `--safe-area-*` y utilidades `pt-safe-top`, `pb-safe-bottom`, `px-safe`. `viewport-fit=cover` en Storybook.
- Grises de sistema de iOS (`color.gray.*`), material de barras (`color.surface.bar`, `blur.material`), `color.line.raised`, `size.bar.nav/tab`.
- Estilos de texto `large-title`, `footnote` y `caption-sm`.

### Cambiado
- Color de marca y de acción: azul `#3c66fb` (nueva paleta `color.cobalt`) en lugar de teal, a petición de Ruben. Afecta a botones principales, enlaces, foco, switches y pestaña seleccionada. Se elimina la paleta teal.
- Tipografía: fuente del sistema (SF Pro) con Inter de respaldo; escala de Dynamic Type (texto base de 17 pt).
- Colores de iOS en claro (fondo agrupado `#F2F2F7`, texto negro, separadores grises de Apple).
- Modo oscuro revisado (aviso de Ruben): fondo negro, tarjetas `#1C1C1E` que se distinguen del fondo, contorno visible en las tarjetas elevadas, botón principal con texto blanco y grises con mejor contraste.
- Card `elevated`: contorno fino (`card.edge`), invisible en claro.

## [0.2.2] - 2026-12-15

### Cambiado
- Badge: radio de 2 px en lugar de píldora (petición de Ruben). Nuevo primitivo `radius.half` y semántico `radius.tag`.
- Historias de BrandLogo: la primera y la de tamaños muestran el logo de Allianz; las iniciales quedan en una historia aparte.

## [0.2.1] - 2026-12-15

### Cambiado
- Logo real de Allianz (emblema) en la oferta de seguro y en las historias de BrandLogo. Los logos de la demo viven en `.storybook/public/logos/`.

## [0.2.0] - 2026-12-15

### Añadido
- Componente BrandLogo (`draft`): logo de una marca sobre placa clara, con iniciales si no hay imagen. Sobre Radix Avatar.
- Tokens semánticos `color.surface.logo` y `size.logo.sm/md/lg`; tokens de componente `brand-logo.*`.
- Card "Oferta de seguro (Tiko)": logo de la aseguradora y línea de prueba social ("+100 personas lo contrataron este mes").

## [0.1.1] - 2026-12-15

### Corregido
- Badge y Button: los iconos ahora se ajustan a su tamaño de token (16 px en Badge, 20 px en Button) y quedan centrados con el texto. Antes se pintaban a 24 px y se salían por abajo.

## [0.1.0] - 2026-12-15

### Añadido
- Base del proyecto: React 19, TypeScript, Tailwind CSS v4, Radix y Storybook.
- Tokens DTCG en tres capas: primitivos, semánticos (modo claro y oscuro) y de componente.
- Generador y validador de tokens (`npm run tokens`).
- Guardarraíles: `AGENTS.md`, reglas, contratos de componente, skills y `npm run check` (tokens, contraste AA, contratos, valores sueltos).
- Componentes en `draft`: Button, Badge, Spinner, TextField, Checkbox, Switch, Card.
- Páginas de fundamentos en Storybook: colores, tipografía, espaciado, radios y sombras.
- CI en cada PR y publicación de Storybook en GitHub Pages.
- ADR 0001 a 0004.
