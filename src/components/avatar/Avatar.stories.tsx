import type { Meta, StoryObj } from "@storybook/react-vite";
import { Avatar } from "./Avatar";

const meta = {
  title: "Componentes/Avatar",
  component: Avatar,
  args: { name: "Lucía Martín", size: "lg" },
  argTypes: { size: { control: "inline-radio", options: ["sm", "md", "lg", "xl"] } },
  parameters: {
    docs: {
      description: {
        component:
          "Foto o iniciales de una persona, en círculo, como en Contactos de iOS. Si no hay foto o no carga, muestra las iniciales. Para marcas usa BrandLogo. Contrato: `contracts/avatar.json`.",
      },
    },
  },
} satisfies Meta<typeof Avatar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Iniciales: Story = {};

export const Tamaños: Story = {
  render: (args) => (
    <div className="flex items-center gap-inline-md">
      <Avatar {...args} size="sm" />
      <Avatar {...args} size="md" />
      <Avatar {...args} size="lg" />
      <Avatar {...args} size="xl" />
    </div>
  ),
};

export const ConFoto: Story = {
  name: "Con foto que no carga (iniciales)",
  args: { src: "./no-existe.jpg", size: "xl" },
};
