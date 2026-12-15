import type { Meta, StoryObj } from "@storybook/react-vite";
import { Switch } from "./Switch";
import { t } from "../../foundations/idioma-historias";

const meta = {
  title: "Componentes/Switch",
  component: Switch,
  args: { label: "Avisarme antes de que caduque la garantía" },
  parameters: {
    en: { label: "Remind me before the warranty expires" },
    docs: { description: { component: "Ajuste que se aplica al instante. Si hace falta pulsar Guardar, usa Checkbox. Contrato: `contracts/switch.json`." } },
  },
  decorators: [(Story) => <div className="max-w-mobile"><Story /></div>],
} satisfies Meta<typeof Switch>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Encendido: Story = { args: { defaultChecked: true } };
export const ConDescripcion: Story = { name: "Con descripción", args: { description: "Te avisamos 30 días antes.", defaultChecked: true }, parameters: { en: { description: "We’ll remind you 30 days before." } } };
export const Deshabilitado: Story = { args: { disabled: true } };

export const AjustesDeAvisos: Story = {
  name: "Ajustes de avisos (Tiko)",
  render: () => (
    <div className="flex flex-col">
      <Switch label={t("Fin de garantía", "Warranty ending")} description={t("30 días antes de que caduque.", "30 days before it expires.")} defaultChecked />
      <Switch label={t("Ofertas de seguros", "Insurance offers")} description={t("Cuando haya un plan para tu producto.", "When there’s a plan for your product.")} />
      <Switch label={t("Accesorios recomendados", "Recommended accessories")} />
    </div>
  ),
};
