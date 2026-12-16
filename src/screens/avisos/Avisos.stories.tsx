import type { Meta, StoryObj } from "@storybook/react-vite";
import { Avisos } from "./Avisos";
import { IPhoneFrame } from "../../foundations/IPhoneFrame";

const meta = {
  title: "Pantallas/7. Avisos",
  parameters: {
    docs: { description: { component: "Bandeja de avisos de Tiko: garantías que caducan, tickets guardados, seguros y accesorios, agrupados por día y con los no leídos marcados. El filtro «Sin leer» deja solo los nuevos y el botón de ajustes abre una hoja con qué avisar. Montada solo con componentes stable a través del servidor MCP; `npm run check` lo comprueba." } },
  },
} satisfies Meta;
export default meta;

export const Pantalla: StoryObj = {
  render: () => (
    <IPhoneFrame>{(screen) => <Avisos container={screen} />}</IPhoneFrame>
  ),
};

/** La primera vez, antes de guardar ningún ticket: aún no hay avisos. */
export const PrimeraVez: StoryObj = {
  name: "Primera vez (vacía)",
  render: () => <IPhoneFrame>{(screen) => <Avisos vacia container={screen} />}</IPhoneFrame>,
};
