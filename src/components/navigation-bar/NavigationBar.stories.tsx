import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Bell, Plus, Receipt, Search, Share, ShieldCheck, User } from "lucide-react";
import { NavigationBar, NavigationBarButton } from "./NavigationBar";
import { TabBar } from "../tab-bar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../card";
import { Badge } from "../badge";
import { IPhoneFrame } from "../../foundations/IPhoneFrame";

const meta = {
  title: "Componentes/NavigationBar",
  component: NavigationBar,
  args: { title: "Mis tickets" },
  parameters: {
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
  args: { actions: <NavigationBarButton label="Añadir ticket" icon={<Plus />} /> },
};

export const Inline: Story = {
  name: "Inline (detalle)",
  args: {
    variant: "inline",
    title: "PlayStation 5",
    backLabel: "Tickets",
    actions: <NavigationBarButton label="Compartir" icon={<Share />} />,
  },
};

export const ConTexto: Story = {
  name: "Con acción de texto",
  args: { variant: "inline", title: "Ajustes", backLabel: "Perfil", actions: <NavigationBarButton label="Editar" /> },
};

const tickets = [
  { product: "PlayStation 5", store: "MediaMarkt · 12 mar 2025", status: "Garantía hasta mar 2027", tone: "success" as const },
  { product: "AirPods Pro", store: "Apple Store · 3 ene 2024", status: "Caduca en 19 días", tone: "warning" as const },
  { product: "Freidora de aire", store: "El Corte Inglés · 8 jun 2022", status: "Sin garantía", tone: "neutral" as const },
  { product: "iPhone 16", store: "Amazon · 20 sep 2025", status: "Garantía hasta sep 2028", tone: "success" as const },
  { product: "Aspiradora Dyson V15", store: "Fnac · 2 feb 2024", status: "Garantía hasta feb 2027", tone: "success" as const },
];

function PantallaTickets() {
  const [tab, setTab] = useState("tickets");
  return (
    <IPhoneFrame>
      <NavigationBar
        title="Mis tickets"
        actions={
          <>
            <NavigationBarButton label="Buscar" icon={<Search />} />
            <NavigationBarButton label="Añadir ticket" icon={<Plus />} />
          </>
        }
      />
      <main className="flex flex-1 flex-col overflow-auto pb-safe-bottom">
        <div className="flex flex-col gap-stack-md px-screen-gutter pt-stack-md pb-screen-tab-bar-clearance">
        {tickets.map((t) => (
          <Card key={t.product}>
            <CardHeader>
              <div className="flex flex-col gap-stack-xs">
                <CardTitle>{t.product}</CardTitle>
                <CardDescription>{t.store}</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <div>
                <Badge tone={t.tone}>{t.status}</Badge>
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
          { value: "tickets", label: "Tickets", icon: <Receipt /> },
          { value: "garantias", label: "Garantías", icon: <ShieldCheck /> },
          { value: "avisos", label: "Avisos", icon: <Bell />, badge: 2 },
          { value: "perfil", label: "Perfil", icon: <User /> },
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
