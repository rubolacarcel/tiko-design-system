// Textos del flujo «Añadir ticket y contratar seguro» (panel lateral y avisos), en español y en inglés.
import { defineTextos } from "../../i18n";

export type PasoHappyPath = "inicio" | "escanear" | "revisar" | "guardado" | "oferta" | "pago" | "contratado" | "asegurado" | "ver" | "garantias" | "avisos" | "perfil" | "bienvenida";

export const textos = defineTextos({
  es: {
    pasos: [
      { id: "inicio", nombre: "Abres Tiko", toca: "Pulsa + (arriba a la derecha) y elige ticket en papel o pedido online. También puedes tocar una compra para ver qué hay dentro." },
      { id: "escanear", nombre: "Escaneas el ticket (si es de papel)", toca: "Pulsa el disparador blanco de abajo." },
      { id: "revisar", nombre: "Revisas los datos detectados", toca: "Pulsa «Guardar», abajo del todo. Si el pedido trae varios artículos, elige cuáles guardar: cada uno tendrá su ficha." },
      { id: "guardado", nombre: "Ves la compra con su garantía", toca: "Baja hasta la tarjeta de Allianz y pulsa «Ver seguro». Si es un pedido online, verás también sus datos y «Reclamar a la tienda»." },
      { id: "oferta", nombre: "Eliges el seguro", toca: "Elige 1 o 2 años y pulsa «Contratar»." },
      { id: "pago", nombre: "Confirmas y pagas", toca: "Marca «Acepto las condiciones» y pulsa «Pagar»." },
      { id: "contratado", nombre: "Seguro contratado", toca: "Pulsa «Volver a mi compra»." },
      { id: "asegurado", nombre: "Tu compra, ya asegurada", toca: "Fin del recorrido. Pulsa «Compras»: la compra ya está en tu lista y puedes abrirla cuando quieras. Pulsa + otra vez para probar el otro tipo de ticket." },
    ] as { id: PasoHappyPath; nombre: string; toca: string }[],
    verCompra: {
      nombre: "Ves una compra que ya tenías",
      toca: "Mira su garantía, pulsa «Ver ticket original» o «Ver seguro». Pulsa «Compras» para volver a la lista.",
    },
    verGarantias: {
      nombre: "Miras tus garantías",
      toca: "Toca una compra para ver su detalle o «Ver seguro» en el aviso de Allianz. Pulsa «Compras» en la barra de abajo para volver.",
    },
    verAvisos: {
      nombre: "Miras tus avisos",
      toca: "Toca un aviso para abrir la compra. Pulsa «Compras» o «Garantías» en la barra de abajo para cambiar de sección.",
    },
    verPerfil: {
      nombre: "Miras tu perfil",
      toca: "Toca «Apariencia» para elegir el modo o «Cerrar sesión» para ver la confirmación. «Cómo funciona Tiko» vuelve a abrir la bienvenida. Pulsa otra pestaña de la barra de abajo para cambiar de sección.",
    },
    verBienvenida: {
      nombre: "Abres Tiko por primera vez",
      toca: "Desliza o pulsa «Continuar» para ver cómo funciona. En la tercera página, «Activar avisos» pide permiso para las notificaciones. «Empezar» o «Saltar» te llevan a tus compras.",
    },
    antesDelRecorrido: "Bienvenida",
    volverGarantias: "Atrás",
    volverAvisos: "Avisos",
    guardado: { title: "Ticket guardado", message: "Te avisaremos antes de que caduque la garantía." },
    asegurado: { title: "Seguro activado", message: (para: string) => `Protección total de Allianz para ${para}.` },
    pasosDelRecorrido: "Pasos del recorrido",
    pasoNdeM: (n: number, m: number) => `Paso ${n} de ${m}`,
    fueraDelRecorrido: "Fuera del recorrido principal",
    empezarDeNuevo: "Empezar de nuevo",
  },
  en: {
    pasos: [
      { id: "inicio", nombre: "You open Tiko", toca: "Tap + (top right) and choose a paper receipt or an online order. You can also tap any purchase to see what’s inside." },
      { id: "escanear", nombre: "You scan the receipt (if it’s paper)", toca: "Tap the white shutter button at the bottom." },
      { id: "revisar", nombre: "You review the detected details", toca: "Tap “Save” at the very bottom. If the order has several items, choose which ones to save: each gets its own page." },
      { id: "guardado", nombre: "You see the purchase and its warranty", toca: "Scroll down to the Allianz card and tap “View insurance”. For an online order you’ll also see its details and “Contact the store”." },
      { id: "oferta", nombre: "You choose the insurance", toca: "Pick 1 or 2 years and tap “Get it”." },
      { id: "pago", nombre: "You confirm and pay", toca: "Tick “I accept the insurance terms” and tap “Pay”." },
      { id: "contratado", nombre: "Insurance confirmed", toca: "Tap “Back to my purchase”." },
      { id: "asegurado", nombre: "Your purchase, now insured", toca: "End of the walkthrough. Tap “Back”: the purchase is now in your list and you can open it anytime. Tap + again to try the other kind of receipt." },
    ],
    verCompra: {
      nombre: "You open a purchase you already had",
      toca: "Check its warranty, tap “View original receipt” or “View insurance”. Tap “Back” to return to the list.",
    },
    verGarantias: {
      nombre: "You check your warranties",
      toca: "Tap a purchase to see its details, or “View insurance” on the Allianz banner. Tap “Purchases” in the bottom bar to go back.",
    },
    verAvisos: {
      nombre: "You check your alerts",
      toca: "Tap an alert to open the purchase. Tap “Purchases” or “Warranties” in the bottom bar to switch sections.",
    },
    verPerfil: {
      nombre: "You check your profile",
      toca: "Tap “Appearance” to pick a mode, or “Sign out” to see the confirmation. “How Tiko works” opens the welcome again. Tap another tab in the bottom bar to switch sections.",
    },
    verBienvenida: {
      nombre: "You open Tiko for the first time",
      toca: "Swipe or tap “Continue” to see how it works. On the third page, “Turn on alerts” asks for notification permission. “Get started” or “Skip” takes you to your purchases.",
    },
    antesDelRecorrido: "Welcome",
    volverGarantias: "Back",
    volverAvisos: "Alerts",
    guardado: { title: "Receipt saved", message: "We’ll remind you before the warranty expires." },
    asegurado: { title: "You’re covered", message: (para: string) => `Full protection from Allianz for ${para}.` },
    pasosDelRecorrido: "Walkthrough steps",
    pasoNdeM: (n: number, m: number) => `Step ${n} of ${m}`,
    fueraDelRecorrido: "Outside the main walkthrough",
    empezarDeNuevo: "Start over",
  },
});
