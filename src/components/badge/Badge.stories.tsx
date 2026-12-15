import type { Meta, StoryObj } from "@storybook/react-vite";
import { AlertTriangle, CheckCircle2, Clock, ShieldCheck } from "lucide-react";
import { Badge } from "./Badge";
import { t } from "../../foundations/idioma-historias";

const meta = {
  title: "Componentes/Badge",
  component: Badge,
  args: { children: "En garantía", tone: "success" },
  argTypes: { tone: { control: "inline-radio", options: ["neutral", "success", "warning", "danger", "info"] }, icon: { control: false } },
  parameters: {
    en: { children: "Under warranty" },
    docs: { description: { component: "Etiqueta corta de estado. El texto siempre dice el estado; el color solo lo refuerza. Contrato: `contracts/badge.json`." } },
  },
} satisfies Meta<typeof Badge>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const EstadosDeGarantia: Story = {
  name: "Estados de garantía (Tiko)",
  render: () => (
    <div className="flex flex-wrap gap-inline-md">
      <Badge tone="success" icon={<CheckCircle2 />}>{t("En garantía", "Under warranty")}</Badge>
      <Badge tone="warning" icon={<Clock />}>{t("Caduca en 30 días", "Expires in 30 days")}</Badge>
      <Badge tone="danger" icon={<AlertTriangle />}>{t("Garantía caducada", "Warranty expired")}</Badge>
      <Badge tone="info" icon={<ShieldCheck />}>{t("Con seguro", "Insured")}</Badge>
      <Badge tone="neutral">{t("Electrónica", "Electronics")}</Badge>
    </div>
  ),
};
