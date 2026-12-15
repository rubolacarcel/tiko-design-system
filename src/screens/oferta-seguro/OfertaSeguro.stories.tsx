import type { Meta, StoryObj } from "@storybook/react-vite";
import { OfertaSeguro } from "./OfertaSeguro";
import { IPhoneFrame } from "../../foundations/IPhoneFrame";

const meta = {
  title: "Pantallas/5. Oferta de seguro",
  parameters: {
    docs: { description: { component: "Seguro de Allianz para la compra, con elección de duración. Montada solo con componentes stable a través del servidor MCP; `npm run check` lo comprueba." } },
  },
} satisfies Meta;
export default meta;

export const Pantalla: StoryObj = {
  render: () => (
    <IPhoneFrame>
      <OfertaSeguro />
    </IPhoneFrame>
  ),
};
