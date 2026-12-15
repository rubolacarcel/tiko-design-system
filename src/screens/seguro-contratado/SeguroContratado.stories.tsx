import type { Meta, StoryObj } from "@storybook/react-vite";
import { SeguroContratado } from "./SeguroContratado";
import { IPhoneFrame } from "../../foundations/IPhoneFrame";

const meta = {
  title: "Pantallas/10. Seguro contratado",
  parameters: {
    docs: { description: { component: "Confirmación de que el seguro está contratado, con el resumen de la póliza. Montada solo con componentes stable a través del servidor MCP; `npm run check` lo comprueba." } },
  },
} satisfies Meta;
export default meta;

export const Pantalla: StoryObj = {
  render: () => (
    <IPhoneFrame>
      <SeguroContratado />
    </IPhoneFrame>
  ),
};
