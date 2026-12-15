import type { Meta, StoryObj } from "@storybook/react-vite";
import { Camera, ChevronRight, Share2, Trash2 } from "lucide-react";
import { Button } from "./Button";

const meta = {
  title: "Componentes/Button",
  component: Button,
  args: { children: "Escanear ticket" },
  argTypes: {
    variant: { control: "inline-radio", options: ["primary", "secondary", "ghost", "danger"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    iconStart: { control: false },
    iconEnd: { control: false },
  },
  parameters: { docs: { description: { component: "Lanza una acción. Solo un `primary` por pantalla o grupo de acciones. Contrato: `contracts/button.json`." } } },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};
export const Secondary: Story = { args: { variant: "secondary", children: "Añadir manualmente" } };
export const Ghost: Story = { args: { variant: "ghost", children: "Ver ticket original" } };
export const Danger: Story = { args: { variant: "danger", children: "Eliminar compra", iconStart: <Trash2 /> } };

export const Tamaños: Story = {
  render: (args) => (
    <div className="flex items-center gap-inline-md">
      <Button {...args} size="sm">Pequeño</Button>
      <Button {...args} size="md">Mediano</Button>
      <Button {...args} size="lg">Grande</Button>
    </div>
  ),
};

export const ConIconos: Story = {
  name: "Con iconos",
  render: (args) => (
    <div className="flex flex-wrap items-center gap-inline-md">
      <Button {...args} iconStart={<Camera />}>Escanear ticket</Button>
      <Button {...args} variant="secondary" iconStart={<Share2 />}>Compartir</Button>
      <Button {...args} variant="ghost" iconEnd={<ChevronRight />}>Ver detalles</Button>
    </div>
  ),
};

export const Estados: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-inline-md">
      <Button {...args}>Reposo</Button>
      <Button {...args} loading>Guardando</Button>
      <Button {...args} disabled>Deshabilitado</Button>
    </div>
  ),
};

export const AnchoCompletoMovil: Story = {
  name: "Ancho completo (móvil)",
  args: { size: "lg", fullWidth: true, iconStart: <Camera /> },
  render: (args) => (
    <div className="flex max-w-mobile flex-col gap-stack-sm">
      <Button {...args} />
      <Button variant="ghost" fullWidth>Subir desde la galería</Button>
    </div>
  ),
};

export const ComoEnlace: Story = {
  name: "Como enlace (asChild)",
  render: () => (
    <Button asChild variant="secondary">
      <a href="#garantia">Ver garantía</a>
    </Button>
  ),
};
