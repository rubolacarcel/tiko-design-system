import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { DetalleCompra, ps5, redmiBuds, smartBand, type Compra } from "./DetalleCompra";
import { VerTicket } from "../ver-ticket/VerTicket";
import { IPhoneFrame } from "../../foundations/IPhoneFrame";

const articulosPedido = [
  { producto: "Xiaomi Smart Band 9", precio: "59,99 €" },
  { producto: "Xiaomi Redmi Buds 6", precio: "39,99 €" },
];

const meta = {
  title: "Pantallas/4. Detalle con garantía",
  parameters: {
    docs: {
      description: {
        component:
          "Detalle de una compra: estado de la garantía, ticket y oferta. Si la compra viene de un pedido online, enseña también los datos del pedido, los otros artículos del mismo pedido (cada uno con su ficha) y «Reclamar a la tienda» (correo con el pedido y la factura ya puestos, y teléfono). «Eliminar compra» abre una alerta. Montada solo con componentes stable a través del servidor MCP; `npm run check` lo comprueba.",
      },
    },
  },
} satisfies Meta;
export default meta;

function Ejemplo({ compra: inicial, asegurado = false }: { compra: Compra; asegurado?: boolean }) {
  const [ticket, setTicket] = useState(false);
  const [compra, setCompra] = useState(inicial);
  return (
    <IPhoneFrame>
      {(screen) => (
        <>
          <DetalleCompra key={compra.producto} compra={compra} asegurado={asegurado} container={screen} onTicket={() => setTicket(true)} onOpenCompra={(p) => setCompra(p === redmiBuds.producto ? redmiBuds : smartBand)} />
          <VerTicket
            open={ticket}
            onOpenChange={setTicket}
            container={screen}
            producto={compra.producto}
            tienda={compra.tienda}
            fecha={compra.fechaCompra}
            precio={compra.precio}
            pedido={compra.pedido}
            articulos={compra.pedido ? articulosPedido : undefined}
          />
        </>
      )}
    </IPhoneFrame>
  );
}

export const TicketEnPapel: StoryObj = { name: "Ticket en papel", render: () => <Ejemplo compra={ps5} /> };
export const PedidoOnline: StoryObj = { name: "Pedido online", render: () => <Ejemplo compra={smartBand} /> };
export const Asegurada: StoryObj = { name: "Con seguro contratado", render: () => <Ejemplo compra={ps5} asegurado /> };
