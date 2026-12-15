import type { Meta, StoryObj } from "@storybook/react-vite";
import { Bienvenida } from "./Bienvenida";
import { IPhoneFrame } from "../../foundations/IPhoneFrame";

const meta = {
  title: "Pantallas/15. Bienvenida",
  parameters: {
    docs: {
      description: {
        component:
          "Bienvenida (onboarding): lo primero que se ve al abrir Tiko por primera vez. Cuatro páginas que se pasan deslizando o con «Continuar», cada una con una pieza real de la app: escanear el ticket, ver tus garantías, recibir avisos (pide permiso de notificaciones con la alerta del sistema) y proteger la compra con un seguro. Puntos de paginación de iOS (PageControl) y «Saltar» arriba. Montada solo con componentes stable a través del servidor MCP; `npm run check` lo comprueba.",
      },
    },
  },
} satisfies Meta;
export default meta;

export const Pantalla: StoryObj = {
  render: () => <IPhoneFrame>{(screen) => <Bienvenida container={screen} />}</IPhoneFrame>,
};

export const Garantias: StoryObj = {
  name: "Página 2: garantías",
  render: () => <IPhoneFrame>{(screen) => <Bienvenida container={screen} paginaInicial={1} />}</IPhoneFrame>,
};

export const Avisos: StoryObj = {
  name: "Página 3: avisos",
  render: () => <IPhoneFrame>{(screen) => <Bienvenida container={screen} paginaInicial={2} />}</IPhoneFrame>,
};

export const Seguro: StoryObj = {
  name: "Página 4: seguro",
  render: () => <IPhoneFrame>{(screen) => <Bienvenida container={screen} paginaInicial={3} />}</IPhoneFrame>,
};
