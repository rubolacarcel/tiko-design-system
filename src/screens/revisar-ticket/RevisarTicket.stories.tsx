import type { Meta, StoryObj } from "@storybook/react-vite";
import { RevisarTicket } from "./RevisarTicket";
import { IPhoneFrame } from "../../foundations/IPhoneFrame";

const meta = {
  title: "Pantallas/2. Revisar datos detectados",
  parameters: {
    docs: { description: { component: "Datos leídos del ticket, editables antes de guardar. Montada solo con componentes stable a través del servidor MCP; `npm run check` lo comprueba." } },
  },
} satisfies Meta;
export default meta;

export const Pantalla: StoryObj = {
  render: () => (
    <IPhoneFrame>
      <RevisarTicket />
    </IPhoneFrame>
  ),
};
