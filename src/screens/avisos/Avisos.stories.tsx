import type { Meta, StoryObj } from "@storybook/react-vite";
import { Avisos } from "./Avisos";
import { IPhoneFrame } from "../../foundations/IPhoneFrame";

const meta = {
  title: "Pantallas/7. Avisos",
  parameters: {
    docs: { description: { component: "Avisos de garantía y qué notificaciones quiere recibir el usuario. Montada solo con componentes stable a través del servidor MCP; `npm run check` lo comprueba." } },
  },
} satisfies Meta;
export default meta;

export const Pantalla: StoryObj = {
  render: () => (
    <IPhoneFrame>
      <Avisos />
    </IPhoneFrame>
  ),
};
