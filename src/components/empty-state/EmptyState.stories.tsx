import type { Meta, StoryObj } from "@storybook/react-vite";
import { CheckCheck, Receipt, ScanLine, SearchX, Globe } from "lucide-react";
import { EmptyState } from "./EmptyState";
import { Button } from "../button";
import { t } from "../../foundations/idioma-historias";

const meta = {
  title: "Componentes/EmptyState",
  component: EmptyState,
  parameters: {
    docs: {
      description: {
        component:
          "Estado vacío: lo que se ve cuando una pantalla no tiene nada que enseñar, como ContentUnavailableView en iOS. Icono en un círculo de color, título, mensaje y, si hace falta, uno o dos botones. Tres tonos: brand (primera vez, invita a empezar), success (todo hecho) y neutral (sin resultados). Contrato: `contracts/empty-state.json`.",
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-sm bg-surface-subtle">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof EmptyState>;
export default meta;
type Story = StoryObj<typeof meta>;

export const PrimeraVez: Story = {
  name: "Primera vez (brand)",
  args: { icon: <Receipt />, title: "", tone: "brand" },
  render: (args) => (
    <EmptyState
      {...args}
      title={t("Aún no tienes tickets", "No receipts yet")}
      description={t("Escanea el ticket de tu compra y te avisaremos antes de que caduque la garantía.", "Scan a receipt and we’ll remind you before the warranty runs out.")}
      actions={
        <>
          <Button size="lg" fullWidth iconStart={<ScanLine />}>
            {t("Escanear ticket", "Scan receipt")}
          </Button>
          <Button size="lg" variant="ghost" fullWidth iconStart={<Globe />}>
            {t("Añadir pedido online", "Add online order")}
          </Button>
        </>
      }
    />
  ),
};

export const TodoHecho: Story = {
  name: "Todo hecho (success)",
  args: { icon: <CheckCheck />, title: "", tone: "success" },
  render: (args) => (
    <EmptyState {...args} title={t("Estás al día", "You’re all caught up")} description={t("No tienes avisos sin leer.", "No unread alerts.")} />
  ),
};

export const SinResultados: Story = {
  name: "Sin resultados (neutral)",
  args: { icon: <SearchX />, title: "", tone: "neutral" },
  render: (args) => (
    <EmptyState {...args} title={t("Sin resultados", "No results")} description={t("Prueba con otro producto o tienda.", "Try another product or store.")} />
  ),
};
