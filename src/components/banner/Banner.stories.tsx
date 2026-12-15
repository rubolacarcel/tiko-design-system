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
import { t } from "../../foundations/idioma-historias";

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
    en: { title: "Your warranty expires in 19 days", action: { label: "View", onClick: () => {} } },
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
  parameters: { en: { title: "Receipt saved", message: "We’ll remind you before the warranty ends.", action: undefined } },
};
export const SoloTexto: Story = { name: "Solo texto", args: { leading: undefined, action: undefined, onDismiss: undefined }, parameters: { en: { action: undefined } } };

const tickets = () => [
  { product: "PlayStation 5", store: "MediaMarkt", tone: "success" as const, status: t("mar 2027", "Mar 2027") },
  { product: "AirPods Pro", store: "Apple Store", tone: "warning" as const, status: t("19 días", "19 days") },
  { product: t("Freidora de aire", "Air fryer"), store: "El Corte Inglés", tone: "neutral" as const, status: t("Caducada", "Expired") },
];

function PantallaTickets() {
  const [visible, setVisible] = useState(true);
  const [filtro, setFiltro] = useState("todos");
  return (
    <IPhoneFrame>
      <NavigationBar title={t("Mis tickets", "My receipts")} actions={<NavigationBarButton label={t("Añadir ticket", "Add receipt")} icon={<Plus />} />} />
      <main className="relative flex flex-1 flex-col gap-stack-md overflow-auto px-screen-gutter pb-stack-lg">
        <SearchField label={t("Buscar tickets", "Search receipts")} placeholder={t("Producto o tienda", "Product or store")} />
        <SegmentedControl
          label={t("Filtrar tickets", "Filter receipts")}
          value={filtro}
          onValueChange={setFiltro}
          items={[
            { value: "todos", label: t("Todos", "All") },
            { value: "garantia", label: t("En garantía", "Under warranty") },
            { value: "caducados", label: t("Caducados", "Expired") },
          ]}
        />
        <List>
          {tickets().map((k) => (
            <ListItem key={k.product} title={k.product} subtitle={k.store} trailing={<Badge tone={k.tone}>{k.status}</Badge>} onClick={() => {}} />
          ))}
        </List>
      </main>
      {visible && (
        <div className="absolute inset-x-none top-none z-50 px-inset-sm pt-safe-top">
          <Banner {...meta.args} title={t(meta.args.title, "Your warranty expires in 19 days")} action={{ label: t("Ver", "View"), onClick: () => {} }} onDismiss={() => setVisible(false)} />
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
