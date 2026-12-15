import type { Meta, StoryObj } from "@storybook/react-vite";
import { AlertTriangle, CheckCircle2, Clock, ShieldCheck } from "lucide-react";
import { Badge } from "./Badge";

const meta = {
  title: "Componentes/Badge",
  component: Badge,
  args: { children: "En garantía", tone: "success" },
  argTypes: { tone: { control: "inline-radio", options: ["neutral", "success", "warning", "danger", "info"] }, icon: { control: false } },
  parameters: { docs: { description: { component: "Etiqueta corta de estado. El texto siempre dice el estado; el color solo lo refuerza. Contrato: `contracts/badge.json`." } } },
} satisfies Meta<typeof Badge>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const EstadosDeGarantia: Story = {
  name: "Estados de garantía (Tiko)",
  render: () => (
    <div className="flex flex-wrap gap-inline-md">
      <Badge tone="success" icon={<CheckCircle2 />}>En garantía</Badge>
      <Badge tone="warning" icon={<Clock />}>Caduca en 30 días</Badge>
      <Badge tone="danger" icon={<AlertTriangle />}>Garantía caducada</Badge>
      <Badge tone="info" icon={<ShieldCheck />}>Con seguro</Badge>
      <Badge tone="neutral">Electrónica</Badge>
    </div>
  ),
};
