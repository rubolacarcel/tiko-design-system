import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Bell, Plus, Receipt, Search, Share, ShieldCheck, User } from "lucide-react";
import { NavigationBar, NavigationBarButton } from "./NavigationBar";
import { TabBar } from "../tab-bar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../card";
import { Badge } from "../badge";
import { IPhoneFrame } from "../../foundations/IPhoneFrame";
import { t } from "../../foundations/idioma-historias";

const meta = {
  title: "Componentes/NavigationBar",
  component: NavigationBar,
  args: { title: "Mis tickets" },
  parameters: {
    en: { title: "My receipts" },
    docs: {
      description: {
        component:
          "Barra superior de iOS: título de la pantalla, botón atrás y hasta dos acciones. `large` para la primera pantalla de cada pestaña; `inline` para pantallas de detalle. Contrato: `contracts/navigation-bar.json`.",
      },
    },
  },
  decorators: [(Story, ctx) => (ctx.parameters.iphone ? <Story /> : <div className="max-w-mobile bg-surface-subtle"><Story /></div>)],
} satisfies Meta<typeof NavigationBar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Large: Story = {
  name: "Large (título grande)",
  render: (args) => <NavigationBar {...args} actions={<NavigationBarButton label={t("Añadir ticket", "Add receipt")} icon={<Plus />} />} />,
};

export const Inline: Story = {
  name: "Inline (detalle)",
  args: {
    variant: "inline",
    title: "PlayStation 5",
    backLabel: "Tickets",
  },
  parameters: { en: { title: "PlayStation 5", backLabel: "Receipts" } },
  render: (args) => <NavigationBar {...args} actions={<NavigationBarButton label={t("Compartir", "Share")} icon={<Share />} />} />,
};

export const ConTexto: Story = {
  name: "Con acción de texto",
  args: { variant: "inline", title: "Ajustes", backLabel: "Perfil" },
  parameters: { en: { title: "Settings", backLabel: "Profile" } },
  render: (args) => <NavigationBar {...args} actions={<NavigationBarButton label={t("Editar", "Edit")} />} />,
};

const tickets = () => [
  { product: "PlayStation 5", store: t("MediaMarkt · 12 mar 2025", "MediaMarkt · Mar 12, 2025"), status: t("Garantía hasta mar 2027", "Warranty until Mar 2027"), tone: "success" as const },
  { product: "AirPods Pro", store: t("Apple Store · 3 ene 2024", "Apple Store · Jan 3, 2024"), status: t("Caduca en 19 días", "Expires in 19 days"), tone: "warning" as const },
  { product: t("Freidora de aire", "Air fryer"), store: t("El Corte Inglés · 8 jun 2022", "El Corte Inglés · Jun 8, 2022"), status: t("Sin garantía", "No warranty"), tone: "neutral" as const },
  { product: "iPhone 16", store: t("Amazon · 20 sep 2025", "Amazon · Sep 20, 2025"), status: t("Garantía hasta sep 2028", "Warranty until Sep 2028"), tone: "success" as const },
  { product: t("Aspiradora Dyson V15", "Dyson V15 vacuum"), store: t("Fnac · 2 feb 2024", "Fnac · Feb 2, 2024"), status: t("Garantía hasta feb 2027", "Warranty until Feb 2027"), tone: "success" as const },
];

function PantallaTickets() {
  const [tab, setTab] = useState("tickets");
  return (
    <IPhoneFrame>
      <NavigationBar
        title={t("Mis tickets", "My receipts")}
        actions={
          <>
            <NavigationBarButton label={t("Buscar", "Search")} icon={<Search />} />
            <NavigationBarButton label={t("Añadir ticket", "Add receipt")} icon={<Plus />} />
          </>
        }
      />
      <main className="flex flex-1 flex-col overflow-auto pb-safe-bottom">
        <div className="flex flex-col gap-stack-md px-screen-gutter pt-stack-md pb-screen-tab-bar-clearance">
        {tickets().map((k) => (
          <Card key={k.product}>
            <CardHeader>
              <div className="flex flex-col gap-stack-xs">
                <CardTitle>{k.product}</CardTitle>
                <CardDescription>{k.store}</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <div>
                <Badge tone={k.tone}>{k.status}</Badge>
              </div>
            </CardContent>
          </Card>
        ))}
        </div>
      </main>
      <TabBar
        value={tab}
        onValueChange={setTab}
        items={[
          { value: "tickets", label: t("Tickets", "Receipts"), icon: <Receipt /> },
          { value: "garantias", label: t("Garantías", "Warranties"), icon: <ShieldCheck /> },
          { value: "avisos", label: t("Avisos", "Alerts"), icon: <Bell />, badge: 2 },
          { value: "perfil", label: t("Perfil", "Profile"), icon: <User /> },
        ]}
      />
    </IPhoneFrame>
  );
}

export const EnUnIPhone: Story = {
  name: "En un iPhone (Tiko)",
  parameters: { iphone: true },
  render: () => <PantallaTickets />,
};
