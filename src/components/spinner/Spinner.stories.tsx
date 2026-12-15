import type { Meta, StoryObj } from "@storybook/react-vite";
import { Spinner } from "./Spinner";
import { t } from "../../foundations/idioma-historias";

const meta = {
  title: "Componentes/Spinner",
  component: Spinner,
  argTypes: { size: { control: "inline-radio", options: ["sm", "md", "lg"] } },
  parameters: { docs: { description: { component: "Carga de duración desconocida. Si la carga tiene forma conocida (una lista), mejor un esqueleto. Contrato: `contracts/spinner.json`." } } },
} satisfies Meta<typeof Spinner>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Tamaños: Story = {
  render: () => (
    <div className="flex items-center gap-inline-lg">
      <Spinner size="sm" />
      <Spinner size="md" />
      <Spinner size="lg" />
    </div>
  ),
};
export const LeyendoTicket: Story = {
  name: "Leyendo ticket (Tiko)",
  render: () => (
    <div className="flex items-center gap-inline-sm text-body-sm text-content-muted">
      <Spinner size="sm" label={t("Leyendo el ticket", "Reading the receipt")} />
      {t("Leyendo el ticket…", "Reading the receipt…")}
    </div>
  ),
};
