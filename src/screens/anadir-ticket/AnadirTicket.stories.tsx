import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AnadirTicket } from "./AnadirTicket";
import { MisCompras } from "../mis-compras/MisCompras";
import { IPhoneFrame } from "../../foundations/IPhoneFrame";

const meta = {
  title: "Pantallas/12. Añadir ticket",
  parameters: {
    docs: { description: { component: "Al pulsar + en Mis compras: escanear un ticket en papel o subir la captura o el PDF de un pedido online. Montada solo con componentes stable a través del servidor MCP; `npm run check` lo comprueba." } },
  },
} satisfies Meta;
export default meta;

function Ejemplo() {
  const [open, setOpen] = useState(true);
  return (
    <IPhoneFrame>
      {(screen) => (
        <>
          <MisCompras onAdd={() => setOpen(true)} />
          <AnadirTicket open={open} onOpenChange={setOpen} container={screen} />
        </>
      )}
    </IPhoneFrame>
  );
}

export const Pantalla: StoryObj = { render: () => <Ejemplo /> };
