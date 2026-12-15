import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { DetalleCompra, ps5, smartBand, type Compra } from "./DetalleCompra";
import { VerTicket } from "../ver-ticket/VerTicket";
import { IPhoneFrame } from "../../foundations/IPhoneFrame";

const meta = {
  title: "Pantallas/4. Detalle con garantía",
  parameters: {
    docs: {
      description: {
        component:
          "Detalle de una compra: estado de la garantía, ticket y oferta. Si la compra viene de un pedido online, enseña también los datos del pedido y «Reclamar a la tienda» (correo con el pedido y la factura ya puestos, y teléfono). «Eliminar compra» abre una alerta. Montada solo con componentes stable a través del servidor MCP; `npm run check` lo comprueba.",
      },
    },
  },
} satisfies Meta;
export default meta;

function Ejemplo({ compra, asegurado = false }: { compra: Compra; asegurado?: boolean }) {
  const [ticket, setTicket] = useState(false);
  return (
    <IPhoneFrame>
      {(screen) => (
        <>
          <DetalleCompra compra={compra} asegurado={asegurado} container={screen} onTicket={() => setTicket(true)} />
          <VerTicket
            open={ticket}
            onOpenChange={setTicket}
            container={screen}
            producto={compra.producto}
            tienda={compra.tienda}
            fecha={compra.fechaCompra}
            precio={compra.precio}
            pedido={compra.pedido}
          />
        </>
      )}
    </IPhoneFrame>
  );
}

export const TicketEnPapel: StoryObj = { name: "Ticket en papel", render: () => <Ejemplo compra={ps5} /> };
export const PedidoOnline: StoryObj = { name: "Pedido online", render: () => <Ejemplo compra={smartBand} /> };
export const Asegurada: StoryObj = { name: "Con seguro contratado", render: () => <Ejemplo compra={ps5} asegurado /> };
