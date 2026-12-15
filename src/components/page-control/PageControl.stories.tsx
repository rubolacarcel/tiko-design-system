import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { PageControl } from "./PageControl";
import { t } from "../../foundations/idioma-historias";

const meta = {
  title: "Componentes/PageControl",
  component: PageControl,
  args: { count: 4, value: 0 },
  parameters: {
    docs: {
      description: {
        component:
          "Puntos de paginación de iOS (UIPageControl): dicen en qué página de un carrusel estás. Es un único control, como en iOS: tocar a la izquierda del punto actual retrocede y a la derecha avanza; con teclado, las flechas. Lo usa la bienvenida de Tiko. Contrato: `contracts/page-control.json`.",
      },
    },
  },
} satisfies Meta<typeof PageControl>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Interactivo: Story = {
  render: function Render(args) {
    const [pagina, setPagina] = useState(args.value);
    return (
      <div className="flex flex-col items-center gap-stack-sm">
        <PageControl {...args} value={pagina} onValueChange={setPagina} />
        <p className="text-footnote text-content-muted">{t(`Página ${pagina + 1} de ${args.count}`, `Page ${pagina + 1} of ${args.count}`)}</p>
      </div>
    );
  },
};

export const Ultima: Story = { name: "Última página", args: { value: 3 } };

export const SobreFondoSuave: Story = {
  name: "Sobre fondo suave",
  render: (args) => (
    <div className="rounded-container bg-surface-subtle p-inset-lg">
      <PageControl {...args} value={1} />
    </div>
  ),
};
