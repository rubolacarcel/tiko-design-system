// Textos de la pantalla 14 (perfil), en español y en inglés. Fechas en ISO: la pantalla las formatea.
// La persona de la demo es inventada.
import { defineTextos } from "../../index";

/** Aspecto de la app que se elige en la hoja de «Apariencia». */
export type Apariencia = "auto" | "clara" | "oscura";

export const textos = defineTextos({
  es: {
    titulo: "Perfil",
    persona: { nombre: "Lucía Martín", correo: "lucia.martin@icloud.com", desde: (mes: string) => `En Tiko desde ${mes}` },
    editar: "Editar perfil",
    resumen: { label: "Tu resumen", tickets: "Tickets", garantias: "En garantía", seguros: "Seguros" },
    tickets: {
      titulo: "Tus tickets",
      correo: "Importar del correo",
      correoValor: "Gmail",
      nube: "Copia en iCloud",
      nubeValor: "Activada",
      exportar: "Exportar tickets",
      pie: "Buscamos facturas de tiendas en tu correo. Nunca leemos otros mensajes.",
    },
    seguros: { titulo: "Seguros y pagos", misSeguros: "Mis seguros", ninguno: "Ninguno", pago: "Método de pago", pagoValor: "Apple Pay" },
    preferencias: {
      titulo: "Preferencias",
      avisos: "Avisos",
      idioma: "Idioma",
      idiomaValor: "Español",
      apariencia: "Apariencia",
      faceId: "Face ID",
      faceIdValor: "Activado",
    },
    aparienciaValores: { auto: "Automática", clara: "Clara", oscura: "Oscura" },
    aparienciaHoja: { titulo: "Apariencia", mensaje: "Automática sigue el modo de tu iPhone." },
    ayuda: { titulo: "Ayuda", centro: "Centro de ayuda", comoFunciona: "Cómo funciona Tiko", privacidad: "Privacidad y datos", valorar: "Valorar Tiko" },
    cerrarSesion: "Cerrar sesión",
    alerta: {
      titulo: "¿Cerrar sesión?",
      mensaje: "Tus tickets siguen guardados en iCloud. Vuelve a entrar para verlos.",
      cancelar: "Cancelar",
      confirmar: "Cerrar sesión",
    },
    version: "Tiko 1.0 · Hecho con el sistema de diseño Tiko",
    pestanas: "Secciones de Tiko",
    tabs: { compras: "Compras", garantias: "Garantías", avisos: "Avisos", perfil: "Perfil" },
  },
  en: {
    titulo: "Profile",
    persona: { nombre: "Lucía Martín", correo: "lucia.martin@icloud.com", desde: (mes: string) => `On Tiko since ${mes}` },
    editar: "Edit profile",
    resumen: { label: "Your summary", tickets: "Receipts", garantias: "Covered", seguros: "Insurance" },
    tickets: {
      titulo: "Your receipts",
      correo: "Import from email",
      correoValor: "Gmail",
      nube: "iCloud backup",
      nubeValor: "On",
      exportar: "Export receipts",
      pie: "We look for store invoices in your inbox. We never read other emails.",
    },
    seguros: { titulo: "Insurance and payments", misSeguros: "My insurance", ninguno: "None", pago: "Payment method", pagoValor: "Apple Pay" },
    preferencias: {
      titulo: "Preferences",
      avisos: "Alerts",
      idioma: "Language",
      idiomaValor: "English",
      apariencia: "Appearance",
      faceId: "Face ID",
      faceIdValor: "On",
    },
    aparienciaValores: { auto: "Automatic", clara: "Light", oscura: "Dark" },
    aparienciaHoja: { titulo: "Appearance", mensaje: "Automatic follows your iPhone's setting." },
    ayuda: { titulo: "Help", centro: "Help center", comoFunciona: "How Tiko works", privacidad: "Privacy and data", valorar: "Rate Tiko" },
    cerrarSesion: "Sign out",
    alerta: {
      titulo: "Sign out?",
      mensaje: "Your receipts stay saved in iCloud. Sign in again to see them.",
      cancelar: "Cancel",
      confirmar: "Sign out",
    },
    version: "Tiko 1.0 · Built with the Tiko design system",
    pestanas: "Tiko sections",
    tabs: { compras: "Purchases", garantias: "Warranties", avisos: "Alerts", perfil: "Profile" },
  },
});
