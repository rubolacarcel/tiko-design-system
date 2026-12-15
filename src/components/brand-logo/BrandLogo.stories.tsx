import type { Meta, StoryObj } from "@storybook/react-vite";
import { BrandLogo } from "./BrandLogo";

const meta = {
  title: "Componentes/BrandLogo",
  component: BrandLogo,
  args: { name: "Allianz" },
  argTypes: { size: { control: "inline-radio", options: ["sm", "md", "lg"] } },
  parameters: {
    docs: {
      description: {
        component:
          "Logo de una marca sobre una placa clara. Si no hay imagen o no carga, muestra las iniciales. Los logos se pasan por `src`; los de la demo están en `.storybook/public/logos/`. Contrato: `contracts/brand-logo.json`.",
      },
    },
  },
} satisfies Meta<typeof BrandLogo>;
export default meta;
type Story = StoryObj<typeof meta>;

export const SinImagen: Story = { name: "Sin imagen (iniciales)" };
export const ConImagen: Story = { name: "Con imagen", args: { name: "Allianz", src: "./logos/allianz.png" } };

export const Tamaños: Story = {
  render: (args) => (
    <div className="flex items-center gap-inline-md">
      <BrandLogo {...args} size="sm" />
      <BrandLogo {...args} size="md" />
      <BrandLogo {...args} size="lg" />
    </div>
  ),
};

export const Marcas: Story = {
  name: "Marcas de Tiko",
  render: () => (
    <div className="flex items-center gap-inline-md">
      <BrandLogo name="Allianz" src="./logos/allianz.png" />
      <BrandLogo name="El Corte Inglés" />
      <BrandLogo name="MediaMarkt" />
      <BrandLogo name="Amazon" />
    </div>
  ),
};
