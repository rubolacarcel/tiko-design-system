import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { MisCompras } from "./MisCompras";
import { AnadirTicket } from "../anadir-ticket/AnadirTicket";
import { IPhoneFrame } from "../../foundations/IPhoneFrame";

const meta = {
  title: "Pantallas/3. Mis compras",
  parameters: {
    docs: { description: { component: "Listado de compras con buscador y filtro por garantía. «+» pregunta si el ticket es en papel o un pedido online (captura o PDF). Montada solo con componentes stable a través del servidor MCP; `npm run check` lo comprueba." } },
  },
} satisfies Meta;
export default meta;

function Ejemplo() {
  const [anadir, setAnadir] = useState(false);
  return (
    <IPhoneFrame>
      {(screen) => (
        <>
          <MisCompras onAdd={() => setAnadir(true)} />
          <AnadirTicket open={anadir} onOpenChange={setAnadir} container={screen} />
        </>
      )}
    </IPhoneFrame>
  );
}

export const Pantalla: StoryObj = { render: () => <Ejemplo /> };

function PrimeraVezEjemplo() {
  const [anadir, setAnadir] = useState(false);
  return (
    <IPhoneFrame>
      {(screen) => (
        <>
          <MisCompras vacia onAdd={() => setAnadir(true)} />
          <AnadirTicket open={anadir} onOpenChange={setAnadir} container={screen} />
        </>
      )}
    </IPhoneFrame>
  );
}

/** La primera vez que abres Tiko, sin nada guardado todavía. */
export const PrimeraVez: StoryObj = { name: "Primera vez (vacía)", render: () => <PrimeraVezEjemplo /> };
