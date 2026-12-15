// Textos de la pantalla 7 (avisos), en español y en inglés. Fechas en ISO: la pantalla las formatea según el idioma.
import { defineTextos } from "../../index";

export const textos = defineTextos({
  es: {
    titulo: "Avisos",
    banner: { titulo: "Tu garantía caduca en 19 días", mensaje: "AirPods Pro · Apple Store", accion: "Ver" },
    proximos: "Próximos a caducar",
    caducados: "Caducados",
    hasta: (fecha: string) => `Garantía hasta el ${fecha}`,
    terminada: (fecha: string) => `Garantía terminada el ${fecha}`,
    dias: (n: number) => `${n} días`,
    caducada: "Caducada",
    productos: { airpods: "AirPods Pro", dyson: "Aspiradora Dyson V15", freidora: "Freidora de aire" },
    queAvisar: "Qué quieres que te avisemos",
    finGarantia: { label: "Fin de garantía", descripcion: "30 días y 7 días antes." },
    seguros: { label: "Ofertas de seguros", descripcion: "Solo para compras en garantía." },
    accesorios: { label: "Accesorios recomendados", descripcion: "Como mucho, uno al mes." },
    secciones: "Secciones de Tiko",
    tabs: { compras: "Compras", garantias: "Garantías", avisos: "Avisos", perfil: "Perfil" },
  },
  en: {
    titulo: "Alerts",
    banner: { titulo: "Your warranty expires in 19 days", mensaje: "AirPods Pro · Apple Store", accion: "View" },
    proximos: "Expiring soon",
    caducados: "Expired",
    hasta: (fecha: string) => `Warranty until ${fecha}`,
    terminada: (fecha: string) => `Warranty ended ${fecha}`,
    dias: (n: number) => `${n} days`,
    caducada: "Expired",
    productos: { airpods: "AirPods Pro", dyson: "Dyson V15 vacuum", freidora: "Air fryer" },
    queAvisar: "What should we remind you about?",
    finGarantia: { label: "Warranty ending", descripcion: "30 days and 7 days before." },
    seguros: { label: "Insurance offers", descripcion: "Only for purchases under warranty." },
    accesorios: { label: "Recommended accessories", descripcion: "One a month at most." },
    secciones: "Tiko sections",
    tabs: { compras: "Purchases", garantias: "Warranties", avisos: "Alerts", perfil: "Profile" },
  },
});
