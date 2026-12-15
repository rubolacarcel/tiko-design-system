import type { Meta, StoryObj } from "@storybook/react-vite";
import { Accesorios } from "./Accesorios";
import { IPhoneFrame } from "../../foundations/IPhoneFrame";

const meta = {
  title: "Pantallas/6. Accesorios recomendados",
  parameters: {
    docs: { description: { component: "Accesorios para el producto, por categoría, con la tienda donde comprarlos. Montada solo con componentes stable a través del servidor MCP; `npm run check` lo comprueba." } },
  },
} satisfies Meta;
export default meta;

export const Pantalla: StoryObj = {
  render: () => (
    <IPhoneFrame>
      <Accesorios />
    </IPhoneFrame>
  ),
};
