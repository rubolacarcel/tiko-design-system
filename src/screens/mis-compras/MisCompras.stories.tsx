import type { Meta, StoryObj } from "@storybook/react-vite";
import { MisCompras } from "./MisCompras";
import { IPhoneFrame } from "../../foundations/IPhoneFrame";

const meta = {
  title: "Pantallas/3. Mis compras",
  parameters: {
    docs: { description: { component: "Listado de compras con buscador y filtro por garantía. Montada solo con componentes stable a través del servidor MCP; `npm run check` lo comprueba." } },
  },
} satisfies Meta;
export default meta;

export const Pantalla: StoryObj = {
  render: () => (
    <IPhoneFrame>
      <MisCompras />
    </IPhoneFrame>
  ),
};
