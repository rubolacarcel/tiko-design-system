import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MoreHorizontal } from "lucide-react";
import { ActionSheet } from "./ActionSheet";
import { Button } from "../button";
import { NavigationBar, NavigationBarButton } from "../navigation-bar";
import { List, ListItem } from "../list";
import { Badge } from "../badge";
import { IPhoneFrame } from "../../foundations/IPhoneFrame";
import { t } from "../../foundations/idioma-historias";

const actions = () => [
  { label: t("Compartir ticket", "Share receipt"), onSelect: () => {} },
  { label: t("Editar datos", "Edit details"), onSelect: () => {} },
  { label: t("Eliminar ticket", "Delete receipt"), onSelect: () => {}, destructive: true },
];

const meta = {
  title: "Componentes/ActionSheet",
  component: ActionSheet,
  args: { title: "Ticket de PlayStation 5", actions: actions() },
  parameters: {
    en: { title: "PlayStation 5 receipt", actions: [{ label: "Share receipt", onSelect: () => {} }, { label: "Edit details", onSelect: () => {} }, { label: "Delete receipt", onSelect: () => {}, destructive: true }] },
    docs: {
      description: {
        component:
          "Action sheet de iOS: elegir qué hacer con algo, con Cancelar aparte. Basada en Radix AlertDialog. Contrato: `contracts/action-sheet.json`.",
      },
    },
  },
} satisfies Meta<typeof ActionSheet>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => <ActionSheet {...args} trigger={<Button variant="secondary">{t("Más opciones", "More options")}</Button>} />,
  decorators: [(Story) => <div className="p-inset-md"><Story /></div>],
};

export const ConMensaje: Story = {
  name: "Con mensaje",
  args: {
    title: "¿Eliminar este ticket?",
    message: "Perderás la foto del ticket y los avisos de garantía.",
    actions: [{ label: "Eliminar ticket", onSelect: () => {}, destructive: true }],
  },
  parameters: {
    en: {
      title: "Delete this receipt?",
      message: "You’ll lose the receipt photo and the warranty reminders.",
      actions: [{ label: "Delete receipt", onSelect: () => {}, destructive: true }],
    },
  },
  render: (args) => <ActionSheet {...args} trigger={<Button variant="danger">{t("Eliminar ticket", "Delete receipt")}</Button>} />,
  decorators: [(Story) => <div className="p-inset-md"><Story /></div>],
};

function DetalleTicket() {
  const [open, setOpen] = useState(true);
  return (
    <IPhoneFrame>
      {(screen) => (
        <>
          <NavigationBar
            variant="inline"
            title="PlayStation 5"
            backLabel={t("Tickets", "Receipts")}
            actions={<NavigationBarButton label={t("Más opciones", "More options")} icon={<MoreHorizontal />} onClick={() => setOpen(true)} />}
          />
          <main className="flex flex-1 flex-col gap-stack-lg overflow-auto px-screen-gutter py-stack-lg">
            <List header={t("Compra", "Purchase")}>
              <ListItem title={t("Tienda", "Store")} value="MediaMarkt" />
              <ListItem title={t("Fecha", "Date")} value={t("12 mar 2025", "Mar 12, 2025")} />
              <ListItem title={t("Precio", "Price")} value={t("549,99 €", "€549.99")} />
            </List>
            <List header={t("Garantía", "Warranty")} footer={t("Te avisaremos 30 días antes de que termine.", "We’ll remind you 30 days before it ends.")}>
              <ListItem title={t("Fin de la garantía", "Warranty ends")} trailing={<Badge tone="success">{t("mar 2027", "Mar 2027")}</Badge>} />
              <ListItem title={t("Ver ticket original", "View original receipt")} onClick={() => {}} />
            </List>
          </main>
          <ActionSheet open={open} onOpenChange={setOpen} title={t("Ticket de PlayStation 5", "PlayStation 5 receipt")} actions={actions()} container={screen} />
        </>
      )}
    </IPhoneFrame>
  );
}

export const EnUnIPhone: Story = {
  name: "En un iPhone (Tiko)",
  render: () => <DetalleTicket />,
};
