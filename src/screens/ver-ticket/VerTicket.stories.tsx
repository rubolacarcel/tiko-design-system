import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { VerTicket } from "./VerTicket";
import { DetalleCompra, ps5, smartBand } from "../detalle-compra/DetalleCompra";
import { IPhoneFrame } from "../../foundations/IPhoneFrame";

const articulosPedido = [
  { producto: "Xiaomi Smart Band 9", precio: "59,99 €" },
  { producto: "Xiaomi Redmi Buds 6", precio: "39,99 €" },
];

const meta = {
  title: "Pantallas/11. Ticket original",
  parameters: {
    docs: { description: { component: "Hoja con el ticket original de una compra, abierta desde el detalle. Si viene de un pedido online, pasa a «Factura del pedido» con el número de pedido y el de factura. Montada solo con componentes stable a través del servidor MCP; `npm run check` lo comprueba." } },
  },
} satisfies Meta;
export default meta;

function Ejemplo({ online = false }: { online?: boolean }) {
  const [open, setOpen] = useState(true);
  const compra = online ? smartBand : ps5;
  return (
    <IPhoneFrame>
      {(screen) => (
        <>
          <DetalleCompra compra={compra} container={screen} onTicket={() => setOpen(true)} />
          <VerTicket
            open={open}
            onOpenChange={setOpen}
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

export const TicketEnPapel: StoryObj = { name: "Ticket en papel", render: () => <Ejemplo /> };
export const FacturaDelPedido: StoryObj = { name: "Factura del pedido online", render: () => <Ejemplo online /> };
