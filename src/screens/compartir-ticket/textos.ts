// Textos de la pantalla 8 (compartir ticket), en español y en inglés.
import { defineTextos } from "../../index";

const ejemplo = { producto: "PlayStation 5 Slim", tienda: "MediaMarkt", fechaCompra: "2025-03-12" };

export const textos = defineTextos({
  es: {
    titulo: "Compartir ticket",
    enviarPor: "Enviar por",
    mensajes: "Mensajes",
    correo: "Correo",
    copiarEnlace: { titulo: "Copiar enlace", subtitulo: "Caduca en 7 días" },
    incluirFoto: "Incluir la foto del ticket",
    ocultarPrecio: { label: "Ocultar el precio", descripcion: "Útil si es un regalo." },
    correoDestino: { label: "Correo de destino", placeholder: "nombre@ejemplo.com" },
    enviar: "Enviar ticket",
    ejemplo,
  },
  en: {
    titulo: "Share receipt",
    enviarPor: "Send via",
    mensajes: "Messages",
    correo: "Mail",
    copiarEnlace: { titulo: "Copy link", subtitulo: "Expires in 7 days" },
    incluirFoto: "Include the receipt photo",
    ocultarPrecio: { label: "Hide the price", descripcion: "Handy if it’s a gift." },
    correoDestino: { label: "Recipient’s email", placeholder: "name@example.com" },
    enviar: "Send receipt",
    ejemplo,
  },
});
