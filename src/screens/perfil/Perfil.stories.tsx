import type { Meta, StoryObj } from "@storybook/react-vite";
import { Perfil } from "./Perfil";
import { IPhoneFrame } from "../../foundations/IPhoneFrame";

const meta = {
  title: "Pantallas/14. Perfil",
  parameters: {
    docs: {
      description: {
        component:
          "Pestaña «Perfil»: avatar, nombre y correo, resumen de lo que guardas (tickets, en garantía, seguros) y ajustes agrupados como en Ajustes de iOS, con iconos de color: tickets, seguros y pagos, preferencias y ayuda. «Apariencia» abre una hoja de acciones y «Cerrar sesión» pide confirmación. Montada solo con componentes stable a través del servidor MCP; `npm run check` lo comprueba.",
      },
    },
  },
} satisfies Meta;
export default meta;

export const Pantalla: StoryObj = {
  render: () => <IPhoneFrame>{(screen) => <Perfil container={screen} />}</IPhoneFrame>,
};

/** Después de contratar un seguro en el recorrido. */
export const ConSeguro: StoryObj = {
  name: "Con un seguro contratado",
  render: () => <IPhoneFrame>{(screen) => <Perfil container={screen} resumen={{ tickets: 9, garantias: 8, seguros: 1 }} />}</IPhoneFrame>,
};
