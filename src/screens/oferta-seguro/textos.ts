// Textos de la pantalla 5 (oferta de seguro), en español y en inglés. Los precios van en euros y se formatean según el idioma.
import { defineTextos } from "../../index";

export const textos = defineTextos({
  es: {
    titulo: "Seguro",
    volver: "PS5",
    para: "tu PlayStation 5",
    proteccionPara: (para: string) => `Protección total para ${para}`,
    aseguradora: "Allianz · Daños, líquidos y robo",
    opiniones: (nota: string, total: string) => `${nota} · ${total} opiniones`,
    sinPermanencia: "Sin permanencia",
    duracion: "Duración del seguro",
    anos: { "1": "1 año", "2": "2 años" },
    alMes: (precio: string) => `${precio}/mes`,
    total: { "1": (total: string) => `${total} el primer año`, "2": (total: string) => `${total} en dos años` },
    queCubre: "Qué cubre",
    coberturas: [
      { titulo: "Golpes y caídas", detalle: "Reparación o sustitución" },
      { titulo: "Líquidos", detalle: "Derrames accidentales" },
      { titulo: "Robo", detalle: "Con denuncia en 48 horas" },
    ],
    contratar: (precio: string) => `Contratar por ${precio}`,
    nota: "Contratas con Allianz. Puedes cancelarlo cuando quieras.",
  },
  en: {
    titulo: "Insurance",
    volver: "PS5",
    para: "your PlayStation 5",
    proteccionPara: (para: string) => `Full protection for ${para}`,
    aseguradora: "Allianz · Damage, liquids and theft",
    opiniones: (nota: string, total: string) => `${nota} · ${total} reviews`,
    sinPermanencia: "No commitment",
    duracion: "Insurance length",
    anos: { "1": "1 year", "2": "2 years" },
    alMes: (precio: string) => `${precio}/mo`,
    total: { "1": (total: string) => `${total} the first year`, "2": (total: string) => `${total} over two years` },
    queCubre: "What’s covered",
    coberturas: [
      { titulo: "Drops and knocks", detalle: "Repair or replacement" },
      { titulo: "Liquids", detalle: "Accidental spills" },
      { titulo: "Theft", detalle: "Reported within 48 hours" },
    ],
    contratar: (precio: string) => `Get it for ${precio}`,
    nota: "Provided by Allianz. Cancel anytime.",
  },
});
