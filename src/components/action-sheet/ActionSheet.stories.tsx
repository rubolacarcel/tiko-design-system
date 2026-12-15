import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MoreHorizontal } from "lucide-react";
import { ActionSheet } from "./ActionSheet";
import { Button } from "../button";
import { NavigationBar, NavigationBarButton } from "../navigation-bar";
import { List, ListItem } from "../list";
import { Badge } from "../badge";
import { IPhoneFrame } from "../../foundations/IPhoneFrame";

const actions = [
  { label: "Compartir ticket", onSelect: () => {} },
  { label: "Editar datos", onSelect: () => {} },
  { label: "Eliminar ticket", onSelect: () => {}, destructive: true },
];

const meta = {
  title: "Componentes/ActionSheet",
  component: ActionSheet,
  args: { title: "Ticket de PlayStation 5", actions },
  parameters: {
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
  args: { trigger: <Button variant="secondary">Más opciones</Button> },
  decorators: [(Story) => <div className="p-inset-md"><Story /></div>],
};

export const ConMensaje: Story = {
  name: "Con mensaje",
  args: {
    trigger: <Button variant="danger">Eliminar ticket</Button>,
    title: "¿Eliminar este ticket?",
    message: "Perderás la foto del ticket y los avisos de garantía.",
    actions: [{ label: "Eliminar ticket", onSelect: () => {}, destructive: true }],
  },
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
            backLabel="Tickets"
            actions={<NavigationBarButton label="Más opciones" icon={<MoreHorizontal />} onClick={() => setOpen(true)} />}
          />
          <main className="flex flex-1 flex-col gap-stack-lg overflow-auto px-screen-gutter py-stack-lg">
            <List header="Compra">
              <ListItem title="Tienda" value="MediaMarkt" />
              <ListItem title="Fecha" value="12 mar 2025" />
              <ListItem title="Precio" value="549,99 €" />
            </List>
            <List header="Garantía" footer="Te avisaremos 30 días antes de que termine.">
              <ListItem title="Fin de la garantía" trailing={<Badge tone="success">mar 2027</Badge>} />
              <ListItem title="Ver ticket original" onClick={() => {}} />
            </List>
          </main>
          <ActionSheet open={open} onOpenChange={setOpen} title="Ticket de PlayStation 5" actions={actions} container={screen} />
        </>
      )}
    </IPhoneFrame>
  );
}

export const EnUnIPhone: Story = {
  name: "En un iPhone (Tiko)",
  render: () => <DetalleTicket />,
};
