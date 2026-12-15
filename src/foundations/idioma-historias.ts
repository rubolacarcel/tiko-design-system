// Idioma de las historias de Storybook (material de demostración, como IPhoneFrame).
// El selector de idioma de la barra de Storybook lo fija antes de pintar cada historia.
// Las historias de componentes escriben sus textos de ejemplo con t("español", "English");
// los args de texto se traducen con parameters.en (ver .storybook/preview.tsx).
import type { Idioma } from "../i18n";

let actual: Idioma = "es";

export function fijarIdiomaHistorias(idioma: Idioma) {
  actual = idioma;
}

/** Texto de ejemplo de una historia en el idioma elegido en Storybook. */
export function t(es: string, en: string): string {
  return actual === "en" ? en : es;
}
