// Textos de la pantalla 15 (bienvenida), en español y en inglés. Fechas en ISO y precios en euros: la pantalla los formatea.
// Las compras de las ilustraciones son las de la demo (Mis compras y Garantías).
import { defineTextos } from "../../index";

export const textos = defineTextos({
  es: {
    titulo: "Bienvenida a Tiko",
    saltar: "Saltar",
    continuar: "Continuar",
    empezar: "Empezar",
    paginas: "Cómo funciona Tiko",
    paginaNdeM: (n: number, m: number) => `${n} de ${m}`,
    escanear: {
      titulo: "Tus tickets, a mano",
      texto: "Escanea el ticket de papel o importa el pedido online. Tiko lee la tienda, la fecha y el precio por ti.",
      detectado: "Ticket detectado",
      producto: "PlayStation 5 Slim",
      tienda: "MediaMarkt",
      fecha: "Fecha de compra",
      precio: "Precio",
      garantia: "Garantía",
      garantiaValor: "3 años",
    },
    garantias: {
      titulo: "Garantías bajo control",
      texto: "Cada compra guarda su garantía y te dice cuánto le queda. Sin papeles ni cajas que buscar.",
      cabecera: "En garantía",
      filas: [
        {
          producto: "AirPods Pro",
          tienda: "Apple Store",
          quedan: "19 días",
          tono: "warning",
        },
        {
          producto: "Aspiradora Dyson V15",
          tienda: "Fnac",
          quedan: "14 meses",
          tono: "success",
        },
        {
          producto: "PlayStation 5 Slim",
          tienda: "MediaMarkt",
          quedan: "27 meses",
          tono: "success",
        },
      ] as {
        producto: string;
        tienda: string;
        quedan: string;
        tono: "warning" | "success";
      }[],
    },
    avisos: {
      titulo: "Te avisamos a tiempo",
      texto: "Antes de que caduque una garantía te llega un aviso, para que puedas reclamar o protegerla.",
      boton: "Activar avisos",
      ahora: "ahora",
      ayer: "ayer",
      aviso1: {
        titulo: "Garantía a punto de acabar",
        mensaje: "A tus AirPods Pro les quedan 19 días de garantía. ¿Quieres protegerlos?",
      },
      aviso2: {
        titulo: "Ticket guardado",
        mensaje: (hasta: string) => `PlayStation 5 Slim, de MediaMarkt. En garantía hasta ${hasta}.`,
      },
      permiso: {
        titulo: "«Tiko» quiere enviarte notificaciones",
        mensaje: "Las notificaciones pueden incluir alertas, sonidos e indicadores. Puedes cambiarlas en Ajustes.",
        noPermitir: "No permitir",
        permitir: "Permitir",
      },
    },
    seguro: {
      titulo: "Protege lo que compras",
      texto: "Elige un seguro de Allianz o los accesorios que encajan con tus compras, sin salir de Tiko.",
      marca: "Allianz",
      oferta: "Protección total",
      para: "Para tu PlayStation 5",
      recomendado: "Recomendado",
      desde: (precio: string) => `Desde ${precio} al mes`,
      accesorios: "Accesorios para tu PS5",
      productos: [
        { nombre: "Mando DualSense", tienda: "Amazon", precio: 64.99 },
        {
          nombre: "Estación de carga DualSense",
          tienda: "MediaMarkt",
          precio: 29.99,
        },
      ],
    },
  },
  en: {
    titulo: "Welcome to Tiko",
    saltar: "Skip",
    continuar: "Continue",
    empezar: "Get started",
    paginas: "How Tiko works",
    paginaNdeM: (n: number, m: number) => `${n} of ${m}`,
    escanear: {
      titulo: "Receipts at hand",
      texto: "Scan a paper receipt or import an online order. Tiko reads the store, date and price for you.",
      detectado: "Receipt detected",
      producto: "PlayStation 5 Slim",
      tienda: "MediaMarkt",
      fecha: "Purchase date",
      precio: "Price",
      garantia: "Warranty",
      garantiaValor: "3 years",
    },
    garantias: {
      titulo: "Warranties in check",
      texto: "Each purchase keeps its warranty and shows how long is left. No paper, no boxes to dig out.",
      cabecera: "Covered",
      filas: [
        {
          producto: "AirPods Pro",
          tienda: "Apple Store",
          quedan: "19 days",
          tono: "warning",
        },
        {
          producto: "Dyson V15 vacuum",
          tienda: "Fnac",
          quedan: "14 months",
          tono: "success",
        },
        {
          producto: "PlayStation 5 Slim",
          tienda: "MediaMarkt",
          quedan: "27 months",
          tono: "success",
        },
      ] as {
        producto: string;
        tienda: string;
        quedan: string;
        tono: "warning" | "success";
      }[],
    },
    avisos: {
      titulo: "Reminders in time",
      texto: "Before a warranty runs out you get an alert, so you can make a claim or protect it.",
      boton: "Turn on alerts",
      ahora: "now",
      ayer: "yesterday",
      aviso1: {
        titulo: "Warranty ending soon",
        mensaje: "Your AirPods Pro have 19 days of warranty left. Want to protect them?",
      },
      aviso2: {
        titulo: "Receipt saved",
        mensaje: (hasta: string) => `PlayStation 5 Slim, from MediaMarkt. Covered until ${hasta}.`,
      },
      permiso: {
        titulo: "“Tiko” Would Like to Send You Notifications",
        mensaje: "Notifications may include alerts, sounds and icon badges. These can be configured in Settings.",
        noPermitir: "Don’t Allow",
        permitir: "Allow",
      },
    },
    seguro: {
      titulo: "Protect what you buy",
      texto: "Pick Allianz insurance or accessories that fit your purchases, without leaving Tiko.",
      marca: "Allianz",
      oferta: "Full protection",
      para: "For your PlayStation 5",
      recomendado: "Recommended",
      desde: (precio: string) => `From ${precio} a month`,
      accesorios: "Accessories for your PS5",
      productos: [
        { nombre: "DualSense controller", tienda: "Amazon", precio: 64.99 },
        {
          nombre: "DualSense charging station",
          tienda: "MediaMarkt",
          precio: 29.99,
        },
      ],
    },
  },
});
