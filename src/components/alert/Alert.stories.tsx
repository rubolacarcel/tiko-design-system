import type { Meta, StoryObj } from "@storybook/react-vite";
import { Alert } from "./Alert";
import { Button } from "../button";
import { IPhoneFrame } from "../../foundations/IPhoneFrame";
import { NavigationBar } from "../navigation-bar";
import { List, ListItem } from "../list";
import { t } from "../../foundations/idioma-historias";

const meta = {
  title: "Componentes/Alert",
  component: Alert,
  args: {
    title: "¿Eliminar este ticket?",
    message: "Perderás la foto del ticket y los avisos de garantía de tu PlayStation 5.",
    actions: [
      { label: "Cancelar", style: "cancel" },
      { label: "Eliminar", style: "destructive", onSelect: () => {} },
    ],
  },
  parameters: {
    en: {
      title: "Delete this receipt?",
      message: "You’ll lose the receipt photo and the warranty reminders for your PlayStation 5.",
      actions: [
        { label: "Cancel", style: "cancel" },
        { label: "Delete", style: "destructive", onSelect: () => {} },
      ],
    },
    docs: { description: { component: "Alerta de iOS para confirmar algo importante o avisar de un error. Basada en Radix AlertDialog. Contrato: `contracts/alert.json`." } },
  },
} satisfies Meta<typeof Alert>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => <Alert {...args} trigger={<Button variant="danger">{t("Eliminar ticket", "Delete receipt")}</Button>} />,
  decorators: [(Story) => <div className="p-inset-md"><Story /></div>],
};

export const UnBoton: Story = {
  name: "Un botón (error)",
  args: {
    title: "No se puede leer el ticket",
    message: "La foto está borrosa. Prueba con más luz y el ticket bien estirado.",
    actions: [{ label: "Entendido", style: "cancel" }],
  },
  parameters: {
    en: {
      title: "Can’t read the receipt",
      message: "The photo is blurry. Try with more light and the receipt flat.",
      actions: [{ label: "OK", style: "cancel" }],
    },
  },
  render: (args) => <Alert {...args} trigger={<Button variant="secondary">{t("Escanear ticket", "Scan receipt")}</Button>} />,
  decorators: [(Story) => <div className="p-inset-md"><Story /></div>],
};

export const TresBotones: Story = {
  name: "Tres botones",
  args: {
    title: "¿Te avisamos antes de que caduque?",
    message: "Tiko te enviará una notificación 30 días antes del fin de la garantía.",
    actions: [
      { label: "Permitir", onSelect: () => {} },
      { label: "Solo esta vez", onSelect: () => {} },
      { label: "Ahora no", style: "cancel" },
    ],
  },
  parameters: {
    en: {
      title: "Remind you before it expires?",
      message: "Tiko will send you a notification 30 days before the warranty ends.",
      actions: [
        { label: "Allow", onSelect: () => {} },
        { label: "Just this once", onSelect: () => {} },
        { label: "Not now", style: "cancel" },
      ],
    },
  },
  render: (args) => <Alert {...args} trigger={<Button variant="secondary">{t("Activar avisos", "Turn on reminders")}</Button>} />,
  decorators: [(Story) => <div className="p-inset-md"><Story /></div>],
};

export const EnUnIPhone: Story = {
  name: "En un iPhone (Tiko)",
  render: (args) => (
    <IPhoneFrame>
      {(screen) => (
        <>
          <NavigationBar variant="inline" title="PlayStation 5" backLabel={t("Tickets", "Receipts")} />
          <main className="flex flex-1 flex-col gap-stack-lg px-screen-gutter py-stack-lg">
            <List header={t("Compra", "Purchase")}>
              <ListItem title={t("Tienda", "Store")} value="MediaMarkt" />
              <ListItem title={t("Fecha", "Date")} value={t("12 mar 2025", "Mar 12, 2025")} />
            </List>
            <List>
              <ListItem title={t("Eliminar ticket", "Delete receipt")} destructive onClick={() => {}} />
            </List>
          </main>
          <Alert {...args} open container={screen} />
        </>
      )}
    </IPhoneFrame>
  ),
};
