// Textos de la pantalla 12 (añadir ticket), en español y en inglés.
import { defineTextos } from "../../index";

export const textos = defineTextos({
  es: {
    titulo: "Añadir ticket",
    pregunta: "¿Cómo tienes el ticket?",
    papel: "Escanear un ticket en papel",
    online: "Subir captura o PDF de un pedido online",
  },
  en: {
    titulo: "Add receipt",
    pregunta: "What kind of receipt is it?",
    papel: "Scan a paper receipt",
    online: "Upload an order screenshot or PDF",
  },
});
