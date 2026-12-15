import type { Preview } from "@storybook/react-vite";
import "../src/styles/global.css";
import { IdiomaProvider, type Idioma } from "../src/i18n";
import { fijarIdiomaHistorias } from "../src/foundations/idioma-historias";

const preview: Preview = {
  globalTypes: {
    theme: {
      description: "Modo de color",
      toolbar: {
        title: "Modo",
        icon: "mirror",
        items: [
          { value: "light", title: "Claro", icon: "sun" },
          { value: "dark", title: "Oscuro", icon: "moon" },
        ],
        dynamicTitle: true,
      },
    },
    idioma: {
      description: "Idioma de las pantallas, los flujos y los textos de ejemplo",
      toolbar: {
        title: "Idioma",
        icon: "globe",
        items: [
          { value: "es", title: "Español", right: "ES" },
          { value: "en", title: "English", right: "EN" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: "light", idioma: "es" },
  decorators: [
    (Story, context) => {
      const theme = context.globals.theme ?? "light";
      const idioma: Idioma = context.globals.idioma === "en" ? "en" : "es";
      document.documentElement.dataset.theme = theme;
      document.documentElement.lang = idioma;
      fijarIdiomaHistorias(idioma);
      // Los args de texto de una historia se traducen con parameters.en: { children: "Scan receipt" }.
      const en = idioma === "en" ? (context.parameters.en as Record<string, unknown> | undefined) : undefined;
      return (
        <IdiomaProvider idioma={idioma}>
          <div data-theme={theme} lang={idioma} className="bg-surface-default text-content-default p-inset-md">
            {en ? <Story args={{ ...context.args, ...en }} /> : <Story />}
          </div>
        </IdiomaProvider>
      );
    },
  ],
  parameters: {
    layout: "fullscreen",
    controls: { expanded: true },
    a11y: { test: "error" },
    options: { storySort: { order: ["Introducción", "Flujos", "Fundamentos", "Componentes", "Pantallas"] } },
  },
};
export default preview;
