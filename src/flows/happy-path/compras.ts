// Las compras de la demo, con todo lo que enseña su detalle. Coinciden con la lista de «Mis compras».
import { ps5, redmiBuds, smartBand, type Compra } from "../../screens/detalle-compra/DetalleCompra";

export interface CompraDemo extends Compra {
  /** Para qué es el seguro, con su artículo («tu PlayStation 5»). */
  para: string;
  /** Número del ticket. */
  numeroTicket: string;
}

export const compras: Record<string, CompraDemo> = {
  "PlayStation 5 Slim": { ...ps5, para: "tu PlayStation 5", numeroTicket: "0457-118" },
  "AirPods Pro": {
    producto: "AirPods Pro",
    corto: "AirPods",
    tienda: "Apple Store",
    precio: "279,00 €",
    fechaCompra: "3 ene 2024",
    finGarantia: "3 ene 2026",
    estado: "La garantía caduca en 19 días",
    tono: "warning",
    avisoActivado: true,
    oferta: { titulo: "Sigue protegido cuando acabe la garantía", descripcion: "Seguro de daños, pérdida y robo de Allianz desde 4,49 €/mes." },
    accesorios: "Accesorios para tus AirPods",
    para: "tus AirPods Pro",
    numeroTicket: "R1520-0093",
  },
  "Xiaomi Smart Band 9": { ...smartBand, para: "tu Xiaomi Smart Band 9", numeroTicket: "ES-2512-0417731" },
  "Xiaomi Redmi Buds 6": { ...redmiBuds, para: "tus Xiaomi Redmi Buds 6", numeroTicket: "ES-2512-0417731" },
  "iPhone 16": {
    producto: "iPhone 16",
    corto: "iPhone",
    tienda: "Amazon",
    precio: "959,00 €",
    fechaCompra: "20 sep 2025",
    finGarantia: "20 sep 2028",
    estado: "En garantía · quedan 2 años y 9 meses",
    tono: "success",
    avisoActivado: true,
    oferta: { titulo: "Protege tu iPhone", descripcion: "Pantalla rota, líquidos y robo con Allianz desde 4,49 €/mes." },
    accesorios: "Fundas y cargadores para tu iPhone",
    para: "tu iPhone 16",
    numeroTicket: "402-7718235",
  },
  "Aspiradora Dyson V15": {
    producto: "Aspiradora Dyson V15",
    corto: "Dyson",
    tienda: "Fnac",
    precio: "699,00 €",
    fechaCompra: "2 feb 2024",
    finGarantia: "2 feb 2027",
    estado: "En garantía · quedan 1 año y 2 meses",
    tono: "success",
    avisoActivado: false,
    oferta: { titulo: "Protege tu aspiradora", descripcion: "Averías y daños accidentales con Allianz desde 4,49 €/mes." },
    accesorios: "Recambios para tu Dyson",
    para: "tu aspiradora Dyson V15",
    numeroTicket: "FN-22981",
  },
  "Freidora de aire": {
    producto: "Freidora de aire",
    corto: "Freidora",
    tienda: "El Corte Inglés",
    precio: "89,90 €",
    fechaCompra: "8 jun 2021",
    finGarantia: "8 jun 2023",
    estado: "Sin garantía · terminó el 8 jun 2023",
    tono: "neutral",
    avisoActivado: false,
    para: "tu freidora",
    numeroTicket: "ECI-551204",
  },
};
