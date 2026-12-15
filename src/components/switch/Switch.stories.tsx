import type { Meta, StoryObj } from "@storybook/react-vite";
import { Switch } from "./Switch";

const meta = {
  title: "Componentes/Switch",
  component: Switch,
  args: { label: "Avisarme antes de que caduque la garantía" },
  parameters: { docs: { description: { component: "Ajuste que se aplica al instante. Si hace falta pulsar Guardar, usa Checkbox. Contrato: `contracts/switch.json`." } } },
  decorators: [(Story) => <div className="max-w-mobile"><Story /></div>],
} satisfies Meta<typeof Switch>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Encendido: Story = { args: { defaultChecked: true } };
export const ConDescripcion: Story = { name: "Con descripción", args: { description: "Te avisamos 30 días antes.", defaultChecked: true } };
export const Deshabilitado: Story = { args: { disabled: true } };

export const AjustesDeAvisos: Story = {
  name: "Ajustes de avisos (Tiko)",
  render: () => (
    <div className="flex flex-col">
      <Switch label="Fin de garantía" description="30 días antes de que caduque." defaultChecked />
      <Switch label="Ofertas de seguros" description="Cuando haya un plan para tu producto." />
      <Switch label="Accesorios recomendados" />
    </div>
  ),
};
