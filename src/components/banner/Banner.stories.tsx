import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Bell, CheckCircle2, Plus } from "lucide-react";
import { Banner } from "./Banner";
import { IPhoneFrame } from "../../foundations/IPhoneFrame";
import { NavigationBar, NavigationBarButton } from "../navigation-bar";
import { SearchField } from "../search-field";
import { SegmentedControl } from "../segmented-control";
import { List, ListItem } from "../list";
import { Badge } from "../badge";

const meta = {
  title: "Componentes/Banner",
  component: Banner,
  args: {
    title: "Tu garantía caduca en 19 días",
    message: "AirPods Pro · Apple Store",
    leading: <Bell className="size-icon-lg text-content-warning" />,
    action: { label: "Ver", onClick: () => {} },
    onDismiss: () => {},
  },
  parameters: {
    docs: { description: { component: "Aviso flotante de iOS que informa sin interrumpir. Contrato: `contracts/banner.json`." } },
  },
  decorators: [(Story, ctx) => (ctx.parameters.iphone ? <Story /> : <div className="max-w-mobile bg-surface-subtle p-inset-md"><Story /></div>)],
} satisfies Meta<typeof Banner>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Exito: Story = {
  name: "Ticket guardado",
  args: { title: "Ticket guardado", message: "Te avisaremos antes de que termine la garantía.", leading: <CheckCircle2 className="size-icon-lg text-content-success" />, action: undefined },
};
export const SoloTexto: Story = { name: "Solo texto", args: { leading: undefined, action: undefined, onDismiss: undefined } };

const tickets = [
  { product: "PlayStation 5", store: "MediaMarkt", tone: "success" as const, status: "mar 2027" },
  { product: "AirPods Pro", store: "Apple Store", tone: "warning" as const, status: "19 días" },
  { product: "Freidora de aire", store: "El Corte Inglés", tone: "neutral" as const, status: "Caducada" },
];

function PantallaTickets() {
  const [visible, setVisible] = useState(true);
  const [filtro, setFiltro] = useState("todos");
  return (
    <IPhoneFrame>
      <NavigationBar title="Mis tickets" actions={<NavigationBarButton label="Añadir ticket" icon={<Plus />} />} />
      <main className="relative flex flex-1 flex-col gap-stack-md overflow-auto px-screen-gutter pb-stack-lg">
        <SearchField label="Buscar tickets" placeholder="Producto o tienda" />
        <SegmentedControl
          label="Filtrar tickets"
          value={filtro}
          onValueChange={setFiltro}
          items={[
            { value: "todos", label: "Todos" },
            { value: "garantia", label: "En garantía" },
            { value: "caducados", label: "Caducados" },
          ]}
        />
        <List>
          {tickets.map((t) => (
            <ListItem key={t.product} title={t.product} subtitle={t.store} trailing={<Badge tone={t.tone}>{t.status}</Badge>} onClick={() => {}} />
          ))}
        </List>
      </main>
      {visible && (
        <div className="absolute inset-x-none top-none z-50 px-inset-sm pt-safe-top">
          <Banner {...meta.args} onDismiss={() => setVisible(false)} />
        </div>
      )}
    </IPhoneFrame>
  );
}

export const EnUnIPhone: Story = {
  name: "En un iPhone (Tiko)",
  parameters: { iphone: true },
  render: () => <PantallaTickets />,
};
