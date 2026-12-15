// Textos de la pantalla 11 (ticket original), en español y en inglés.
import { defineTextos } from "../../index";

/** Ticket de ejemplo: la PlayStation 5 de la demo (fecha ISO, precio en euros). */
const ejemplo = { producto: "PlayStation 5 Slim", tienda: "MediaMarkt", fecha: "2025-03-12", precio: 449.99, numero: "0457-118" };

export const textos = defineTextos({
  es: {
    factura: "Factura del pedido",
    ticket: "Ticket original",
    pdfGuardado: "PDF guardado en Tiko",
    guardado: "Guardado en Tiko",
    datosPedido: "Datos del pedido",
    datosTicket: "Datos del ticket",
    justificante: "Sirve como justificante de compra para reclamar la garantía.",
    numeroPedido: "Número de pedido",
    numeroFactura: "Número de factura",
    numeroTicket: "Número de ticket",
    fecha: "Fecha",
    articulo: "Artículo",
    articuloN: (n: number) => `Artículo ${n}`,
    pago: "Pago",
    pagadoOnline: "Pagado online",
    tarjeta: "Tarjeta ···4821",
    descargar: "Descargar PDF",
    ejemplo,
  },
  en: {
    factura: "Order invoice",
    ticket: "Original receipt",
    pdfGuardado: "PDF saved in Tiko",
    guardado: "Saved in Tiko",
    datosPedido: "Order details",
    datosTicket: "Receipt details",
    justificante: "Works as proof of purchase for warranty claims.",
    numeroPedido: "Order number",
    numeroFactura: "Invoice number",
    numeroTicket: "Receipt number",
    fecha: "Date",
    articulo: "Item",
    articuloN: (n: number) => `Item ${n}`,
    pago: "Payment",
    pagadoOnline: "Paid online",
    tarjeta: "Card ···4821",
    descargar: "Download PDF",
    ejemplo,
  },
});
