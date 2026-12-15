import type { Meta, StoryObj } from "@storybook/react-vite";
import { DetalleCompra } from "./DetalleCompra";
import { IPhoneFrame } from "../../foundations/IPhoneFrame";

const meta = {
  title: "Pantallas/4. Detalle con garantía",
  parameters: {
    docs: { description: { component: "Detalle de una compra: estado de la garantía, ticket y oferta. «Eliminar compra» abre una alerta. Montada solo con componentes stable a través del servidor MCP; `npm run check` lo comprueba." } },
  },
} satisfies Meta;
export default meta;

export const Pantalla: StoryObj = {
  render: () => (
    <IPhoneFrame>
      {(screen) => <DetalleCompra container={screen} />}
    </IPhoneFrame>
  ),
};
