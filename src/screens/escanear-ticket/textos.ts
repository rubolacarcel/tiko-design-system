// Textos de la pantalla 1 (escanear ticket). La cámara trae sus propios textos (CameraScanner); aquí solo va la imagen de ejemplo.
import { defineTextos } from "../../index";

export const textos = defineTextos({
  es: { imagen: "./demo/ticket-camara.svg" },
  en: { imagen: "./demo/ticket-camara-en.svg" },
});
