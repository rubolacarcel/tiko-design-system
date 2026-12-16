// Textos de la pantalla 7 (avisos), en español y en inglés. Fechas en ISO y precios en euros en `datos`:
// la pantalla los formatea según el idioma y se los pasa al mensaje.
// El «hoy» de la demo es el 15 de diciembre de 2025, como en Garantías y en el detalle de cada compra.
import { defineTextos } from "../../index";

/** Cuándo llegó el aviso: agrupa la lista. */
export type Cuando = "hoy" | "semana" | "antes";

/** Datos del mensaje ya formateados por la pantalla. */
export type Partes = { fecha: string; mes: string; precio: string };

/**
 * Un aviso. `marca` elige el logo; `abre` es el id de la compra que se abre al pulsarlo,
 * y `oferta` indica que abre la oferta de seguro de esa compra. `leido` es el estado inicial.
 * `hora` es la hora o el día relativo («9:41», «Ayer»); si no hay, se muestra `dia` (ISO) formateado.
 */
export type Aviso = {
  id: string;
  marca: string;
  titulo: string;
  /** Recibe los `datos` ya formateados («3 ene 2026», «4,49 €»). */
  mensaje: (d: Partes) => string;
  hora?: string;
  dia?: string;
  datos?: { fecha?: string; mes?: string; precio?: number };
  cuando: Cuando;
  abre: string;
  oferta?: boolean;
  leido?: boolean;
};

export const textos = defineTextos({
  es: {
    titulo: "Avisos",
    ajustes: "Ajustes de avisos",
    filtro: { label: "Qué avisos ver", todos: "Todos", sinLeer: "Sin leer", sinLeerN: (n: string) => `Sin leer (${n})` },
    grupos: { hoy: "Hoy", semana: "Esta semana", antes: "Anteriores" },
    pie: "Guardamos los avisos 90 días. Tus tickets se quedan siempre.",
    vacio: { titulo: "Estás al día", mensaje: "No tienes avisos sin leer. Te escribimos antes de que caduque una garantía." },
    primeraVez: {
      titulo: "Aún no tienes avisos",
      mensaje: "Cuando guardes un ticket, aquí te avisaremos 30 y 7 días antes de que caduque la garantía.",
      anadir: "Añadir ticket",
      ajustes: "Elegir qué avisar",
    },
    hoja: {
      titulo: "Qué quieres que te avisemos",
      descripcion: "Solo te escribimos cuando hay algo que hacer.",
      finGarantia: { label: "Fin de garantía", descripcion: "30 días y 7 días antes de que caduque." },
      tickets: { label: "Tickets guardados", descripcion: "Cuando detectamos un ticket o un pedido online." },
      seguros: { label: "Ofertas de seguros", descripcion: "Solo para compras que siguen en garantía." },
      accesorios: { label: "Accesorios recomendados", descripcion: "Como mucho, uno al mes." },
    },
    pestanas: "Secciones de Tiko",
    tabs: { compras: "Compras", garantias: "Garantías", avisos: "Avisos", perfil: "Perfil" },
    avisos: [
      { id: "airpods-19", marca: "Apple Store", titulo: "Tu garantía caduca en 19 días", mensaje: (d: Partes) => `AirPods Pro · Termina el ${d.fecha}. Revisa que funcionan bien antes.`, datos: { fecha: "2026-01-03" }, hora: "9:41", cuando: "hoy", abre: "airpods" },
      { id: "allianz-airpods", marca: "Allianz", titulo: "Protege tus AirPods", mensaje: (d: Partes) => `Seguro de daños y robo de Allianz desde ${d.precio} al mes. Sin permanencia.`, datos: { precio: 4.49 }, hora: "9:40", cuando: "hoy", abre: "airpods", oferta: true },
      { id: "iphone-guardado", marca: "Amazon", titulo: "Ticket guardado: iPhone 16", mensaje: (d: Partes) => `3 años de garantía, hasta el ${d.fecha}. Te avisaremos antes.`, datos: { fecha: "2028-09-20" }, hora: "Ayer", cuando: "semana", abre: "iphone-16", leido: true },
      { id: "garmin-correa", marca: "Decathlon", titulo: "Correa para tu Forerunner", mensaje: (d: Partes) => `QuickFit de 22 mm, compatible con tu Garmin. ${d.precio} en Decathlon.`, datos: { precio: 29.99 }, hora: "Lunes", cuando: "semana", abre: "garmin", leido: true },
      { id: "xiaomi-pedido", marca: "Xiaomi Store", titulo: "Pedido online guardado", mensaje: (d: Partes) => `Xiaomi Smart Band 9 y Redmi Buds 6. Los dos tienen garantía hasta ${d.mes}.`, datos: { mes: "2028-12-05" }, dia: "2025-12-10", cuando: "antes", abre: "smart-band-9", leido: true },
      { id: "freidora-fin", marca: "El Corte Inglés", titulo: "Garantía terminada: freidora", mensaje: () => "El ticket sigue guardado por si lo necesitas para una reparación.", dia: "2023-06-08", cuando: "antes", abre: "freidora", leido: true },
    ] as Aviso[],
  },
  en: {
    titulo: "Alerts",
    ajustes: "Alert settings",
    filtro: { label: "Which alerts to show", todos: "All", sinLeer: "Unread", sinLeerN: (n: string) => `Unread (${n})` },
    grupos: { hoy: "Today", semana: "This week", antes: "Earlier" },
    pie: "We keep alerts for 90 days. Your receipts stay forever.",
    vacio: { titulo: "You’re all caught up", mensaje: "No unread alerts. We’ll write before a warranty expires." },
    primeraVez: {
      titulo: "No alerts yet",
      mensaje: "Once you save a receipt, we’ll remind you here 30 and 7 days before the warranty runs out.",
      anadir: "Add receipt",
      ajustes: "Choose what to hear about",
    },
    hoja: {
      titulo: "What should we remind you about?",
      descripcion: "We only write when there’s something to do.",
      finGarantia: { label: "Warranty ending", descripcion: "30 days and 7 days before it expires." },
      tickets: { label: "Saved receipts", descripcion: "When we detect a receipt or an online order." },
      seguros: { label: "Insurance offers", descripcion: "Only for purchases still under warranty." },
      accesorios: { label: "Recommended accessories", descripcion: "One a month at most." },
    },
    pestanas: "Tiko sections",
    tabs: { compras: "Purchases", garantias: "Warranties", avisos: "Alerts", perfil: "Profile" },
    avisos: [
      { id: "airpods-19", marca: "Apple Store", titulo: "Warranty ends in 19 days", mensaje: (d: Partes) => `AirPods Pro · Ends ${d.fecha}. Check they work properly before then.`, datos: { fecha: "2026-01-03" }, hora: "9:41 AM", cuando: "hoy", abre: "airpods" },
      { id: "allianz-airpods", marca: "Allianz", titulo: "Protect your AirPods", mensaje: (d: Partes) => `Allianz damage and theft cover from ${d.precio} a month. Cancel anytime.`, datos: { precio: 4.49 }, hora: "9:40 AM", cuando: "hoy", abre: "airpods", oferta: true },
      { id: "iphone-guardado", marca: "Amazon", titulo: "Receipt saved: iPhone 16", mensaje: (d: Partes) => `3-year warranty, until ${d.fecha}. We’ll remind you before it ends.`, datos: { fecha: "2028-09-20" }, hora: "Yesterday", cuando: "semana", abre: "iphone-16", leido: true },
      { id: "garmin-correa", marca: "Decathlon", titulo: "A band for your Forerunner", mensaje: (d: Partes) => `22 mm QuickFit, compatible with your Garmin. ${d.precio} at Decathlon.`, datos: { precio: 29.99 }, hora: "Monday", cuando: "semana", abre: "garmin", leido: true },
      { id: "xiaomi-pedido", marca: "Xiaomi Store", titulo: "Online order saved", mensaje: (d: Partes) => `Xiaomi Smart Band 9 and Redmi Buds 6. Both are under warranty until ${d.mes}.`, datos: { mes: "2028-12-05" }, dia: "2025-12-10", cuando: "antes", abre: "smart-band-9", leido: true },
      { id: "freidora-fin", marca: "El Corte Inglés", titulo: "Warranty ended: air fryer", mensaje: () => "The receipt is still saved in case you need it for a repair.", dia: "2023-06-08", cuando: "antes", abre: "freidora", leido: true },
    ],
  },
});
