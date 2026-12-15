import type { Meta, StoryObj } from "@storybook/react-vite";
import { Garantias } from "./Garantias";
import { IPhoneFrame } from "../../foundations/IPhoneFrame";

const meta = {
  title: "Pantallas/13. Garantías",
  parameters: {
    docs: {
      description: {
        component:
          "Pestaña «Garantías»: cuánto valor cubren tus garantías, las que caducan pronto (con aviso para ampliar con Allianz), las que siguen en vigor con los meses que quedan y las caducadas. Montada solo con componentes stable a través del servidor MCP; `npm run check` lo comprueba.",
      },
    },
  },
} satisfies Meta;
export default meta;

export const Pantalla: StoryObj = {
  render: () => (
    <IPhoneFrame>
      <Garantias />
    </IPhoneFrame>
  ),
};

/** Con los AirPods ya asegurados: la fila lo indica y el aviso de Allianz ya no sale. */
export const ConSeguro: StoryObj = {
  name: "Con una compra asegurada",
  render: () => (
    <IPhoneFrame>
      <Garantias aseguradas={["airpods"]} />
    </IPhoneFrame>
  ),
};
