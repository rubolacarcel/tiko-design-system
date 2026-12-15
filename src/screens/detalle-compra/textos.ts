// Textos de la pantalla 4 (detalle de una compra), en español y en inglés. Los datos de ejemplo son inventados.
import { defineTextos } from "../../index";
import type { Compra } from "./DetalleCompra";

/** Datos que no cambian con el idioma: nombres de producto y tienda, precios (en euros) y fechas (ISO). */
const ps5 = { id: "ps5", producto: "PlayStation 5 Slim", corto: "PS5", tienda: "MediaMarkt", precio: 449.99, fechaCompra: "2025-03-12", finGarantia: "2028-03-12", tono: "success", avisoActivado: true } as const;
/** Número de póliza de ejemplo. */
const POLIZA = "ALZ-48213";
const pedidoXiaomi = {
  numeroPedido: "ES-2512-0417731",
  numeroFactura: "FES2C000000048213",
  vendedor: "Xiaomi Store España",
  email: "soporte@xiaomistore.example",
  telefono: "900 000 000",
};
const smartBand = { id: "smart-band-9", producto: "Xiaomi Smart Band 9", corto: "Band 9", tienda: "Xiaomi Store", precio: 59.99, fechaCompra: "2025-12-05", finGarantia: "2028-12-05", tono: "success", avisoActivado: true } as const;
const redmiBuds = { id: "redmi-buds-6", producto: "Xiaomi Redmi Buds 6", corto: "Buds 6", tienda: "Xiaomi Store", precio: 39.99, fechaCompra: "2025-12-05", finGarantia: "2028-12-05", tono: "success", avisoActivado: true } as const;

/** Las tres compras de ejemplo, comprobadas contra el tipo Compra. */
const ejemplos = (c: Record<"ps5" | "smartBand" | "redmiBuds", Compra>) => c;

export const textos = defineTextos({
  es: {
    volver: "Compras",
    compartir: "Compartir ticket",
    pedidoOnline: "Pedido online",
    aseguradoCon: "Asegurado con Allianz",
    garantia: "Garantía",
    teAvisaremos: "Te avisaremos 30 días antes de que termine.",
    fechaCompra: "Fecha de compra",
    finGarantia: "Fin de la garantía",
    avisoCaducidad: "Aviso de caducidad",
    activado: "Activado",
    desactivado: "Desactivado",
    numeroPedido: "Número de pedido",
    numeroFactura: "Número de factura",
    vendidoPor: "Vendido por",
    pago: "Pago",
    pagado: "Pagado",
    mismoPedido: "En el mismo pedido",
    mismoPedidoNota: "Cada artículo tiene su propia ficha y su propia garantía.",
    reclamar: "Reclamar a la tienda",
    reclamarNota: "El correo ya lleva el número de pedido y el de factura.",
    escribir: "Escribir a la tienda",
    llamar: "Llamar",
    asunto: (pedido: string) => `Reclamación del pedido ${pedido}`,
    cuerpo: (producto: string, pedido: string, factura: string, fecha: string, fin: string) =>
      `Hola:\n\nTengo un problema con ${producto} (pedido ${pedido}, factura ${factura}), comprado el ${fecha} y en garantía hasta el ${fin}.\n\n`,
    ticket: "Ticket",
    verFactura: "Ver factura del pedido",
    verTicket: "Ver ticket original",
    seguro: "Seguro",
    seguroNota: "Puedes cancelarlo cuando quieras desde la app de Allianz.",
    proteccionTotal: "Protección total",
    coberturas: "Daños, líquidos y robo",
    activo: "Activo",
    numeroPoliza: "Número de póliza",
    poliza: POLIZA,
    verSeguro: "Ver seguro",
    eliminar: "Eliminar compra",
    eliminarTitulo: "¿Eliminar esta compra?",
    eliminarMensaje: "Perderás el ticket y los avisos de garantía.",
    cancelar: "Cancelar",
    eliminarBoton: "Eliminar",
    ejemplos: ejemplos({
      ps5: {
        ...ps5,
        estado: "En garantía · quedan 2 años y 3 meses",
        oferta: { titulo: "Protege tu PlayStation", descripcion: "Seguro de daños y líquidos de Allianz desde 4,49 €/mes." },
        accesorios: "Accesorios para tu PS5",
      },
      smartBand: {
        ...smartBand,
        estado: "En garantía · quedan 3 años",
        oferta: { titulo: "Protege tu pulsera", descripcion: "Pantalla rota, líquidos y robo con Allianz desde 4,49 €/mes." },
        accesorios: "Correas para tu Smart Band",
        pedido: { ...pedidoXiaomi, otrosArticulos: [{ id: redmiBuds.id, producto: redmiBuds.producto }] },
      },
      redmiBuds: {
        ...redmiBuds,
        estado: "En garantía · quedan 3 años",
        oferta: { titulo: "Protege tus auriculares", descripcion: "Pérdida, robo y daños con Allianz desde 4,49 €/mes." },
        pedido: { ...pedidoXiaomi, otrosArticulos: [{ id: smartBand.id, producto: smartBand.producto }] },
      },
    }),
  },
  en: {
    volver: "Back",
    compartir: "Share receipt",
    pedidoOnline: "Online order",
    aseguradoCon: "Insured with Allianz",
    garantia: "Warranty",
    teAvisaremos: "We’ll remind you 30 days before it ends.",
    fechaCompra: "Purchase date",
    finGarantia: "Warranty ends",
    avisoCaducidad: "Expiry reminder",
    activado: "On",
    desactivado: "Off",
    numeroPedido: "Order number",
    numeroFactura: "Invoice number",
    vendidoPor: "Sold by",
    pago: "Payment",
    pagado: "Paid",
    mismoPedido: "In the same order",
    mismoPedidoNota: "Each item has its own page and its own warranty.",
    reclamar: "Contact the store",
    reclamarNota: "The email already includes the order and invoice numbers.",
    escribir: "Email the store",
    llamar: "Call",
    asunto: (pedido: string) => `Claim for order ${pedido}`,
    cuerpo: (producto: string, pedido: string, factura: string, fecha: string, fin: string) =>
      `Hello,\n\nI have a problem with my ${producto} (order ${pedido}, invoice ${factura}), bought on ${fecha} and under warranty until ${fin}.\n\n`,
    ticket: "Receipt",
    verFactura: "View order invoice",
    verTicket: "View original receipt",
    seguro: "Insurance",
    seguroNota: "You can cancel anytime from the Allianz app.",
    proteccionTotal: "Full protection",
    coberturas: "Damage, liquids and theft",
    activo: "Active",
    numeroPoliza: "Policy number",
    poliza: POLIZA,
    verSeguro: "View insurance",
    eliminar: "Delete purchase",
    eliminarTitulo: "Delete this purchase?",
    eliminarMensaje: "You’ll lose the receipt and the warranty reminders.",
    cancelar: "Cancel",
    eliminarBoton: "Delete",
    ejemplos: ejemplos({
      ps5: {
        ...ps5,
        estado: "Under warranty · 2 years 3 months left",
        oferta: { titulo: "Protect your PlayStation", descripcion: "Damage and liquid cover from Allianz, from €4.49/month." },
        accesorios: "Accessories for your PS5",
      },
      smartBand: {
        ...smartBand,
        estado: "Under warranty · 3 years left",
        oferta: { titulo: "Protect your band", descripcion: "Cracked screen, liquids and theft with Allianz, from €4.49/month." },
        accesorios: "Straps for your Smart Band",
        pedido: { ...pedidoXiaomi, otrosArticulos: [{ id: redmiBuds.id, producto: redmiBuds.producto }] },
      },
      redmiBuds: {
        ...redmiBuds,
        estado: "Under warranty · 3 years left",
        oferta: { titulo: "Protect your earbuds", descripcion: "Loss, theft and damage with Allianz, from €4.49/month." },
        pedido: { ...pedidoXiaomi, otrosArticulos: [{ id: smartBand.id, producto: smartBand.producto }] },
      },
    }),
  },
});
