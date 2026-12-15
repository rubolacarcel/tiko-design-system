import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { PagoSeguro } from "./PagoSeguro";
import { OfertaSeguro } from "../oferta-seguro/OfertaSeguro";
import { IPhoneFrame } from "../../foundations/IPhoneFrame";

const meta = {
  title: "Pantallas/9. Confirmar y pagar seguro",
  parameters: {
    docs: { description: { component: "Hoja para confirmar y pagar el seguro, abierta sobre la oferta. El botón de pagar se activa al aceptar las condiciones. Montada solo con componentes stable a través del servidor MCP; `npm run check` lo comprueba." } },
  },
} satisfies Meta;
export default meta;

function Ejemplo() {
  const [open, setOpen] = useState(true);
  return (
    <IPhoneFrame>
      {(screen) => (
        <>
          <OfertaSeguro onContract={() => setOpen(true)} />
          <PagoSeguro open={open} onOpenChange={setOpen} container={screen} onPaid={() => setOpen(false)} />
        </>
      )}
    </IPhoneFrame>
  );
}

export const Pantalla: StoryObj = { render: () => <Ejemplo /> };
