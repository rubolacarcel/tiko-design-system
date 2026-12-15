// Textos de la pantalla 13 (garantías), en español y en inglés. Fechas en ISO y precios en euros: la pantalla los formatea.
// El «hoy» de la demo es el 15 de diciembre de 2025 (el mismo que usa el detalle de cada compra): los días y meses que quedan están calculados para esa fecha.
import { defineTextos } from "../../index";

/** Estado de la garantía: caduca en 30 días o menos, sigue en vigor o ya terminó. */
export type EstadoGarantia = "pronto" | "activa" | "caducada";

/** Una garantía de la lista. El id es el de la compra y no cambia con el idioma. */
export type Garantia = { id: string; producto: string; tienda: string; precio: number; fin: string; estado: EstadoGarantia; dias?: number; meses?: number };

const ps5 = { id: "ps5", tienda: "MediaMarkt", precio: 449.99, fin: "2028-03-12", estado: "activa", meses: 27 } as const;
const airpods = { id: "airpods", producto: "AirPods Pro", tienda: "Apple Store", precio: 279, fin: "2026-01-03", estado: "pronto", dias: 19 } as const;
const band = { id: "smart-band-9", producto: "Xiaomi Smart Band 9", tienda: "Xiaomi Store", precio: 59.99, fin: "2028-12-05", estado: "activa", meses: 36 } as const;
const buds = { id: "redmi-buds-6", producto: "Xiaomi Redmi Buds 6", tienda: "Xiaomi Store", precio: 39.99, fin: "2028-12-05", estado: "activa", meses: 36 } as const;
const iphone = { id: "iphone-16", producto: "iPhone 16", tienda: "Amazon", precio: 959, fin: "2028-09-20", estado: "activa", meses: 33 } as const;
const dyson = { id: "dyson", tienda: "Fnac", precio: 699, fin: "2027-02-02", estado: "activa", meses: 14 } as const;
const garmin = { id: "garmin", producto: "Garmin Forerunner 265", tienda: "Decathlon", precio: 349.99, fin: "2028-06-14", estado: "activa", meses: 30 } as const;
const freidora = { id: "freidora", tienda: "El Corte Inglés", precio: 89.9, fin: "2023-06-08", estado: "caducada" } as const;

export const textos = defineTextos({
  es: {
    titulo: "Garantías",
    resumen: {
      titulo: "Valor protegido",
      descripcion: "Lo que te cubre la garantía de la tienda si algo falla.",
      activas: "Activas",
      pronto: "Caducan pronto",
      caducadas: "Caducadas",
    },
    banner: {
      titulo: (producto: string, dias: number) => `${producto}: quedan ${dias} días`,
      mensaje: (precio: string) => `Amplía la protección con Allianz desde ${precio}/mes.`,
      accion: "Ver seguro",
    },
    secciones: {
      pronto: "Caducan pronto",
      prontoPie: "Te avisamos antes de que caduquen. Puedes cambiarlo en Avisos.",
      activas: "En garantía",
      caducadas: "Caducadas",
      caducadasPie: "El ticket se queda guardado aunque la garantía haya terminado.",
    },
    hasta: (fecha: string) => `Hasta el ${fecha}`,
    terminada: (fecha: string) => `Terminó el ${fecha}`,
    conSeguro: "con seguro",
    dias: (n: number) => `${n} días`,
    meses: (n: number) => (n % 12 === 0 ? (n === 12 ? "1 año" : `${n / 12} años`) : `${n} meses`),
    caducada: "Caducada",
    pestanas: "Secciones de Tiko",
    tabs: { compras: "Compras", garantias: "Garantías", avisos: "Avisos", perfil: "Perfil" },
    garantias: [
      { ...airpods },
      { ...dyson, producto: "Aspiradora Dyson V15" },
      { ...ps5, producto: "PlayStation 5 Slim" },
      { ...garmin },
      { ...iphone },
      { ...band },
      { ...buds },
      { ...freidora, producto: "Freidora de aire" },
    ] as Garantia[],
  },
  en: {
    titulo: "Warranties",
    resumen: {
      titulo: "Value covered",
      descripcion: "What the store warranty covers if something breaks.",
      activas: "Active",
      pronto: "Expiring soon",
      caducadas: "Expired",
    },
    banner: {
      titulo: (producto: string, dias: number) => `${producto}: ${dias} days left`,
      mensaje: (precio: string) => `Extend your cover with Allianz from ${precio}/month.`,
      accion: "View insurance",
    },
    secciones: {
      pronto: "Expiring soon",
      prontoPie: "We’ll remind you before they expire. You can change this in Alerts.",
      activas: "Under warranty",
      caducadas: "Expired",
      caducadasPie: "The receipt stays saved even after the warranty ends.",
    },
    hasta: (fecha: string) => `Until ${fecha}`,
    terminada: (fecha: string) => `Ended ${fecha}`,
    conSeguro: "insured",
    dias: (n: number) => `${n} days`,
    meses: (n: number) => (n % 12 === 0 ? (n === 12 ? "1 year" : `${n / 12} years`) : `${n} months`),
    caducada: "Expired",
    pestanas: "Tiko sections",
    tabs: { compras: "Purchases", garantias: "Warranties", avisos: "Alerts", perfil: "Profile" },
    garantias: [
      { ...airpods },
      { ...dyson, producto: "Dyson V15 vacuum" },
      { ...ps5, producto: "PlayStation 5 Slim" },
      { ...garmin },
      { ...iphone },
      { ...band },
      { ...buds },
      { ...freidora, producto: "Air fryer" },
    ],
  },
});
