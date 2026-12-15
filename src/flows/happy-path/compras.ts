// Las compras de la demo, con todo lo que enseña su detalle, en español y en inglés. Coinciden con la lista de «Mis compras».
// Se guardan por id (no cambia con el idioma). Fechas en ISO y precios en euros: las pantallas los formatean.
import { defineTextos } from "../../i18n";
import type { Compra } from "../../screens/detalle-compra/DetalleCompra";
import { textos as detalle } from "../../screens/detalle-compra/textos";

export interface CompraDemo extends Compra {
  /** Para qué es el seguro, con su artículo («tu PlayStation 5»). */
  para: string;
  /** Número del ticket. */
  numeroTicket: string;
}

const airpods = { id: "airpods", producto: "AirPods Pro", corto: "AirPods", tienda: "Apple Store", precio: 279, fechaCompra: "2024-01-03", finGarantia: "2026-01-03", tono: "warning", avisoActivado: true, numeroTicket: "R1520-0093" } as const;
const iphone = { id: "iphone-16", producto: "iPhone 16", corto: "iPhone", tienda: "Amazon", precio: 959, fechaCompra: "2025-09-20", finGarantia: "2028-09-20", tono: "success", avisoActivado: true, numeroTicket: "402-7718235" } as const;
const dyson = { id: "dyson", corto: "Dyson", tienda: "Fnac", precio: 699, fechaCompra: "2024-02-02", finGarantia: "2027-02-02", tono: "success", avisoActivado: false, numeroTicket: "FN-22981" } as const;
const garmin = { id: "garmin", producto: "Garmin Forerunner 265", corto: "Forerunner", tienda: "Decathlon", precio: 349.99, fechaCompra: "2025-06-14", finGarantia: "2028-06-14", tono: "success", avisoActivado: true, numeroTicket: "DKT-760342" } as const;
const freidora = { id: "freidora", tienda: "El Corte Inglés", precio: 89.9, fechaCompra: "2021-06-08", finGarantia: "2023-06-08", tono: "neutral", avisoActivado: false, numeroTicket: "ECI-551204" } as const;

/** Indexa las compras por id. */
const porId = (lista: CompraDemo[]) => Object.fromEntries(lista.map((c) => [c.id, c])) as Record<string, CompraDemo>;

export const compras = defineTextos({
  es: porId([
    { ...detalle.es.ejemplos.ps5, para: "tu PlayStation 5", numeroTicket: "0457-118" },
    {
      ...airpods,
      estado: "La garantía caduca en 19 días",
      oferta: { titulo: "Sigue protegido cuando acabe la garantía", descripcion: "Seguro de daños, pérdida y robo de Allianz desde 4,49 €/mes." },
      accesorios: "Accesorios para tus AirPods",
      para: "tus AirPods Pro",
    },
    { ...detalle.es.ejemplos.smartBand, para: "tu Xiaomi Smart Band 9", numeroTicket: "ES-2512-0417731" },
    { ...detalle.es.ejemplos.redmiBuds, para: "tus Xiaomi Redmi Buds 6", numeroTicket: "ES-2512-0417731" },
    {
      ...iphone,
      estado: "En garantía · quedan 2 años y 9 meses",
      oferta: { titulo: "Protege tu iPhone", descripcion: "Pantalla rota, líquidos y robo con Allianz desde 4,49 €/mes." },
      accesorios: "Fundas y cargadores para tu iPhone",
      para: "tu iPhone 16",
    },
    {
      ...dyson,
      producto: "Aspiradora Dyson V15",
      estado: "En garantía · quedan 1 año y 2 meses",
      oferta: { titulo: "Protege tu aspiradora", descripcion: "Averías y daños accidentales con Allianz desde 4,49 €/mes." },
      accesorios: "Recambios para tu Dyson",
      para: "tu aspiradora Dyson V15",
    },
    {
      ...garmin,
      estado: "En garantía · quedan 2 años y 6 meses",
      oferta: { titulo: "Protege tu reloj", descripcion: "Golpes, líquidos y robo con Allianz desde 4,49 €/mes." },
      accesorios: "Correas y cargadores para tu Garmin",
      para: "tu Garmin Forerunner 265",
    },
    { ...freidora, producto: "Freidora de aire", corto: "Freidora", estado: "Sin garantía · terminó el 8 jun 2023", para: "tu freidora" },
  ]),
  en: porId([
    { ...detalle.en.ejemplos.ps5, para: "your PlayStation 5", numeroTicket: "0457-118" },
    {
      ...airpods,
      estado: "Warranty expires in 19 days",
      oferta: { titulo: "Stay covered after your warranty ends", descripcion: "Damage, loss and theft cover from Allianz, from €4.49/month." },
      accesorios: "Accessories for your AirPods",
      para: "your AirPods Pro",
    },
    { ...detalle.en.ejemplos.smartBand, para: "your Xiaomi Smart Band 9", numeroTicket: "ES-2512-0417731" },
    { ...detalle.en.ejemplos.redmiBuds, para: "your Xiaomi Redmi Buds 6", numeroTicket: "ES-2512-0417731" },
    {
      ...iphone,
      estado: "Under warranty · 2 years 9 months left",
      oferta: { titulo: "Protect your iPhone", descripcion: "Cracked screen, liquids and theft with Allianz, from €4.49/month." },
      accesorios: "Cases and chargers for your iPhone",
      para: "your iPhone 16",
    },
    {
      ...dyson,
      producto: "Dyson V15 vacuum",
      estado: "Under warranty · 1 year 2 months left",
      oferta: { titulo: "Protect your vacuum", descripcion: "Breakdowns and accidental damage with Allianz, from €4.49/month." },
      accesorios: "Spare parts for your Dyson",
      para: "your Dyson V15 vacuum",
    },
    {
      ...garmin,
      estado: "Under warranty · 2 years 6 months left",
      oferta: { titulo: "Protect your watch", descripcion: "Drops, liquids and theft with Allianz, from €4.49/month." },
      accesorios: "Straps and chargers for your Garmin",
      para: "your Garmin Forerunner 265",
    },
    { ...freidora, producto: "Air fryer", corto: "Air fryer", estado: "No warranty · ended Jun 8, 2023", para: "your air fryer" },
  ]),
});
