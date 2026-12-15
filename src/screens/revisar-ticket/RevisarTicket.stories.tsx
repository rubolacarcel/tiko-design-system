import type { Meta, StoryObj } from "@storybook/react-vite";
import { RevisarTicket } from "./RevisarTicket";
import { IPhoneFrame } from "../../foundations/IPhoneFrame";

const meta = {
  title: "Pantallas/2. Revisar datos detectados",
  parameters: {
    docs: {
      description: {
        component:
          "Datos leídos del ticket, editables antes de guardar. Con un ticket en papel vienen de la foto; con un pedido online (captura o PDF) se leen además el número de pedido, el de factura y el contacto de la tienda. Montada solo con componentes stable a través del servidor MCP; `npm run check` lo comprueba.",
      },
    },
  },
} satisfies Meta;
export default meta;

export const TicketEnPapel: StoryObj = {
  name: "Ticket en papel",
  render: () => (
    <IPhoneFrame>
      <RevisarTicket origen="papel" />
    </IPhoneFrame>
  ),
};

export const PedidoOnline: StoryObj = {
  name: "Pedido online",
  render: () => (
    <IPhoneFrame>
      <RevisarTicket origen="online" />
    </IPhoneFrame>
  ),
};
