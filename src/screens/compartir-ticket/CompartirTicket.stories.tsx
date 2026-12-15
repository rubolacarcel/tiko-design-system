import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { CompartirTicket } from "./CompartirTicket";
import { DetalleCompra } from "../detalle-compra/DetalleCompra";
import { IPhoneFrame } from "../../foundations/IPhoneFrame";

const meta = {
  title: "Pantallas/8. Compartir ticket",
  parameters: {
    docs: { description: { component: "Hoja para compartir el ticket, abierta sobre el detalle de la compra. Montada solo con componentes stable a través del servidor MCP; `npm run check` lo comprueba." } },
  },
} satisfies Meta;
export default meta;

function Ejemplo() {
  const [open, setOpen] = useState(true);
  return (
    <IPhoneFrame>
      {(screen) => (
        <>
          <DetalleCompra container={screen} onShare={() => setOpen(true)} />
          <CompartirTicket open={open} onOpenChange={setOpen} container={screen} />
        </>
      )}
    </IPhoneFrame>
  );
}

export const Pantalla: StoryObj = { render: () => <Ejemplo /> };
