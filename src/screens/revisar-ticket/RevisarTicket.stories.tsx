import type { Meta, StoryObj } from "@storybook/react-vite";
import { RevisarTicket } from "./RevisarTicket";
import { IPhoneFrame } from "../../foundations/IPhoneFrame";

const meta = {
  title: "Pantallas/2. Revisar datos detectados",
  parameters: {
    docs: {
      description: {
        component:
          "Datos leídos del ticket, editables antes de guardar. La fecha de compra se cambia con el selector de ruedas de iOS (DatePicker). Con un ticket en papel vienen de la foto; con un pedido online (captura o PDF) se leen además el número de pedido, el de factura y el contacto de la tienda. Si el pedido trae varios artículos, eliges cuáles guardar y cada uno se convierte en una compra con su propia garantía. Montada solo con componentes stable a través del servidor MCP; `npm run check` lo comprueba.",
      },
    },
  },
} satisfies Meta;
export default meta;

export const TicketEnPapel: StoryObj = {
  name: "Ticket en papel",
  render: () => (
    <IPhoneFrame>{(screen) => <RevisarTicket origen="papel" container={screen} />}</IPhoneFrame>
  ),
};

export const PedidoOnline: StoryObj = {
  name: "Pedido online con varios artículos",
  render: () => (
    <IPhoneFrame>{(screen) => <RevisarTicket origen="online" container={screen} />}</IPhoneFrame>
  ),
};

export const PedidoOnlineUnArticulo: StoryObj = {
  name: "Pedido online con un artículo",
  render: () => (
    <IPhoneFrame>
      {(screen) => <RevisarTicket origen="online" articulos={[{ producto: "Xiaomi Smart Band 9", precio: "59,99 €" }]} container={screen} />}
    </IPhoneFrame>
  ),
};
