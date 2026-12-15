import type { Meta, StoryObj } from "@storybook/react-vite";
import { Alert } from "./Alert";
import { Button } from "../button";
import { IPhoneFrame } from "../../foundations/IPhoneFrame";
import { NavigationBar } from "../navigation-bar";
import { List, ListItem } from "../list";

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
    docs: { description: { component: "Alerta de iOS para confirmar algo importante o avisar de un error. Basada en Radix AlertDialog. Contrato: `contracts/alert.json`." } },
  },
} satisfies Meta<typeof Alert>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { trigger: <Button variant="danger">Eliminar ticket</Button> },
  decorators: [(Story) => <div className="p-inset-md"><Story /></div>],
};

export const UnBoton: Story = {
  name: "Un botón (error)",
  args: {
    trigger: <Button variant="secondary">Escanear ticket</Button>,
    title: "No se puede leer el ticket",
    message: "La foto está borrosa. Prueba con más luz y el ticket bien estirado.",
    actions: [{ label: "Entendido", style: "cancel" }],
  },
  decorators: [(Story) => <div className="p-inset-md"><Story /></div>],
};

export const TresBotones: Story = {
  name: "Tres botones",
  args: {
    trigger: <Button variant="secondary">Activar avisos</Button>,
    title: "¿Te avisamos antes de que caduque?",
    message: "Tiko te enviará una notificación 30 días antes del fin de la garantía.",
    actions: [
      { label: "Permitir", onSelect: () => {} },
      { label: "Solo esta vez", onSelect: () => {} },
      { label: "Ahora no", style: "cancel" },
    ],
  },
  decorators: [(Story) => <div className="p-inset-md"><Story /></div>],
};

export const EnUnIPhone: Story = {
  name: "En un iPhone (Tiko)",
  render: (args) => (
    <IPhoneFrame>
      {(screen) => (
        <>
          <NavigationBar variant="inline" title="PlayStation 5" backLabel="Tickets" />
          <main className="flex flex-1 flex-col gap-stack-lg px-screen-gutter py-stack-lg">
            <List header="Compra">
              <ListItem title="Tienda" value="MediaMarkt" />
              <ListItem title="Fecha" value="12 mar 2025" />
            </List>
            <List>
              <ListItem title="Eliminar ticket" destructive onClick={() => {}} />
            </List>
          </main>
          <Alert {...args} open container={screen} />
        </>
      )}
    </IPhoneFrame>
  ),
};
