import type { Meta, StoryObj } from "@storybook/react-vite";
import { HappyPath } from "./HappyPath";

const meta = {
  title: "Flujos/Añadir ticket y contratar seguro",
  component: HappyPath,
  parameters: {
    docs: {
      description: {
        component:
          "Prototipo navegable del happy path de Tiko: abres la app, escaneas un ticket, revisas los datos, ves la garantía, eliges un seguro de Allianz, lo pagas y vuelves a tu compra ya asegurada. Encadena las pantallas de «Pantallas», todas montadas solo con componentes stable. A la derecha verás en qué paso estás y qué tocar. Desde la lista también puedes abrir cualquier compra que ya tengas para ver su garantía, su ticket original y su seguro.",
      },
    },
  },
} satisfies Meta<typeof HappyPath>;
export default meta;

export const Prototipo: StoryObj<typeof meta> = { args: { pasoInicial: "inicio" } };
