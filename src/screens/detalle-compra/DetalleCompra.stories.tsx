import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { DetalleCompra, useComprasDeEjemplo } from "./DetalleCompra";
import { VerTicket } from "../ver-ticket/VerTicket";
import { IPhoneFrame } from "../../foundations/IPhoneFrame";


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

function Ejemplo({ inicial, asegurado = false }: { inicial: "ps5" | "smartBand"; asegurado?: boolean }) {
  // Las compras de ejemplo cambian con el idioma; se guarda cuál se ve, no sus textos.
  const ejemplos = useComprasDeEjemplo();
  const [ticket, setTicket] = useState(false);
  const [id, setId] = useState<keyof typeof ejemplos>(inicial);
  const compra = ejemplos[id];
  const articulosPedido = [ejemplos.smartBand, ejemplos.redmiBuds].map((c) => ({ producto: c.producto, precio: c.precio }));
  return (
    <IPhoneFrame>
      {(screen) => (
        <>
          <DetalleCompra key={compra.id} compra={compra} asegurado={asegurado} container={screen} onTicket={() => setTicket(true)} onOpenCompra={(otro) => setId(otro === ejemplos.redmiBuds.id ? "redmiBuds" : "smartBand")} />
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

export const TicketEnPapel: StoryObj = { name: "Ticket en papel", render: () => <Ejemplo inicial="ps5" /> };
export const PedidoOnline: StoryObj = { name: "Pedido online", render: () => <Ejemplo inicial="smartBand" /> };
export const Asegurada: StoryObj = { name: "Con seguro contratado", render: () => <Ejemplo inicial="ps5" asegurado /> };
