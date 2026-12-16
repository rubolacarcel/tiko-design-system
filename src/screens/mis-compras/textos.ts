// Textos de la pantalla 3 (mis compras), en español y en inglés. Las fechas van en ISO y la pantalla las formatea según el idioma.
import { defineTextos, type BadgeTone } from "../../index";

/** Las compras de la lista. El id es estable: no cambia con el idioma. */
type CompraLista = { id: string; producto: string; tienda: string; fecha: string; fin: string; tone: BadgeTone; enGarantia: boolean; diasRestantes?: number };
const compra = (id: string, tienda: string, fecha: string, fin: string, extra: Partial<CompraLista> = {}): Omit<CompraLista, "producto"> => ({
  id,
  tienda,
  fecha,
  fin,
  tone: "success",
  enGarantia: true,
  ...extra,
});
const ps5 = compra("ps5", "MediaMarkt", "2025-03-12", "2028-03-12");
const airpods = compra("airpods", "Apple Store", "2024-01-03", "2026-01-03", { tone: "warning", diasRestantes: 19 });
const band = compra("smart-band-9", "Xiaomi Store", "2025-12-05", "2028-12-05");
const buds = compra("redmi-buds-6", "Xiaomi Store", "2025-12-05", "2028-12-05");
const iphone = compra("iphone-16", "Amazon", "2025-09-20", "2028-09-20");
const dyson = compra("dyson", "Fnac", "2024-02-02", "2027-02-02");
const garmin = compra("garmin", "Decathlon", "2025-06-14", "2028-06-14");
const freidora = compra("freidora", "El Corte Inglés", "2021-06-08", "2023-06-08", { tone: "neutral", enGarantia: false });

export const textos = defineTextos({
  es: {
    titulo: "Mis compras",
    anadir: "Añadir ticket",
    buscar: { label: "Buscar compras", placeholder: "Producto o tienda" },
    filtrar: "Filtrar compras",
    filtros: { todos: "Todas", garantia: "En garantía", caducados: "Caducadas" },
    vacio: { titulo: "Sin resultados", mensaje: "No hay compras que coincidan. Prueba con otro producto o tienda." },
    primeraVez: {
      titulo: "Aún no tienes tickets",
      mensaje: "Guarda tu primera compra y Tiko vigilará la garantía por ti. Te avisamos antes de que caduque.",
      escanear: "Escanear ticket",
      online: "Añadir pedido online",
    },
    hasta: (mes: string) => `Garantía hasta ${mes}`,
    caducaEn: (dias: number) => `Caduca en ${dias} días`,
    sinGarantia: "Sin garantía",
    secciones: "Secciones de Tiko",
    tabs: { compras: "Compras", garantias: "Garantías", avisos: "Avisos", perfil: "Perfil" },
    compras: [
      { ...ps5, producto: "PlayStation 5 Slim" },
      { ...airpods, producto: "AirPods Pro" },
      { ...band, producto: "Xiaomi Smart Band 9" },
      { ...buds, producto: "Xiaomi Redmi Buds 6" },
      { ...iphone, producto: "iPhone 16" },
      { ...dyson, producto: "Aspiradora Dyson V15" },
      { ...garmin, producto: "Garmin Forerunner 265" },
      { ...freidora, producto: "Freidora de aire" },
    ] as CompraLista[],
  },
  en: {
    titulo: "My purchases",
    anadir: "Add receipt",
    buscar: { label: "Search purchases", placeholder: "Product or store" },
    filtrar: "Filter purchases",
    filtros: { todos: "All", garantia: "Under warranty", caducados: "Expired" },
    vacio: { titulo: "No results", mensaje: "No purchases match. Try another product or store." },
    primeraVez: {
      titulo: "No receipts yet",
      mensaje: "Save your first purchase and Tiko will keep an eye on the warranty. We’ll remind you before it runs out.",
      escanear: "Scan receipt",
      online: "Add online order",
    },
    hasta: (mes: string) => `Warranty until ${mes}`,
    caducaEn: (dias: number) => `Expires in ${dias} days`,
    sinGarantia: "No warranty",
    secciones: "Tiko sections",
    tabs: { compras: "Purchases", garantias: "Warranties", avisos: "Alerts", perfil: "Profile" },
    compras: [
      { ...ps5, producto: "PlayStation 5 Slim" },
      { ...airpods, producto: "AirPods Pro" },
      { ...band, producto: "Xiaomi Smart Band 9" },
      { ...buds, producto: "Xiaomi Redmi Buds 6" },
      { ...iphone, producto: "iPhone 16" },
      { ...dyson, producto: "Dyson V15 vacuum" },
      { ...garmin, producto: "Garmin Forerunner 265" },
      { ...freidora, producto: "Air fryer" },
    ],
  },
});
