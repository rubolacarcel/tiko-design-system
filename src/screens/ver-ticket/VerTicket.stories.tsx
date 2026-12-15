import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { VerTicket } from "./VerTicket";
import { DetalleCompra } from "../detalle-compra/DetalleCompra";
import { IPhoneFrame } from "../../foundations/IPhoneFrame";

const meta = {
  title: "Pantallas/11. Ticket original",
  parameters: {
    docs: { description: { component: "Hoja con el ticket original de una compra, abierta desde «Ver ticket original» en el detalle. Montada solo con componentes stable a través del servidor MCP; `npm run check` lo comprueba." } },
  },
} satisfies Meta;
export default meta;

function Ejemplo() {
  const [open, setOpen] = useState(true);
  return (
    <IPhoneFrame>
      {(screen) => (
        <>
          <DetalleCompra container={screen} onTicket={() => setOpen(true)} />
          <VerTicket open={open} onOpenChange={setOpen} container={screen} />
        </>
      )}
    </IPhoneFrame>
  );
}

export const Pantalla: StoryObj = { render: () => <Ejemplo /> };
