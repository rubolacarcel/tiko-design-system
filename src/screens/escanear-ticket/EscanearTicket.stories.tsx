import type { Meta, StoryObj } from "@storybook/react-vite";
import { EscanearTicket } from "./EscanearTicket";
import { IPhoneFrame } from "../../foundations/IPhoneFrame";

const meta = {
  title: "Pantallas/1. Escanear ticket",
  parameters: {
    docs: { description: { component: "Cámara para escanear el ticket. Pulsa galería para simular que lo detecta. Montada solo con componentes stable a través del servidor MCP; `npm run check` lo comprueba." } },
  },
} satisfies Meta;
export default meta;

export const Pantalla: StoryObj = {
  render: () => (
    <IPhoneFrame statusBar="light">
      <EscanearTicket />
    </IPhoneFrame>
  ),
};
