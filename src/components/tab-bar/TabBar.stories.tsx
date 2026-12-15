import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Bell, Receipt, ShieldCheck, User } from "lucide-react";
import { TabBar, type TabBarItem } from "./TabBar";

const items: TabBarItem[] = [
  { value: "tickets", label: "Tickets", icon: <Receipt /> },
  { value: "garantias", label: "Garantías", icon: <ShieldCheck /> },
  { value: "avisos", label: "Avisos", icon: <Bell /> },
  { value: "perfil", label: "Perfil", icon: <User /> },
];
const itemsEn: TabBarItem[] = [
  { value: "tickets", label: "Receipts", icon: <Receipt /> },
  { value: "garantias", label: "Warranties", icon: <ShieldCheck /> },
  { value: "avisos", label: "Alerts", icon: <Bell /> },
  { value: "perfil", label: "Profile", icon: <User /> },
];

const meta = {
  title: "Componentes/TabBar",
  component: TabBar,
  args: { items, value: "tickets", className: "relative" },
  parameters: {
    en: { items: itemsEn },
    docs: {
      description: {
        component:
          "Barra de pestañas flotante (estilo iOS 26): cápsula de cristal sobre el contenido con la pestaña activa en una píldora. Entre 2 y 5 pestañas. En las pantallas va con posición absoluta abajo; aquí se muestra con className=\"relative\" solo para la historia. Contrato: `contracts/tab-bar.json`.",
      },
    },
  },
  decorators: [(Story) => <div className="max-w-mobile bg-surface-subtle py-inset-md"><Story /></div>],
} satisfies Meta<typeof TabBar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ConAvisos: Story = {
  name: "Con contador de avisos",
  args: {
    value: "tickets",
    items: items.map((i) => (i.value === "avisos" ? { ...i, badge: 3 } : i.value === "garantias" ? { ...i, badge: 120 } : i)),
  },
  parameters: { en: { items: itemsEn.map((i) => (i.value === "avisos" ? { ...i, badge: 3 } : i.value === "garantias" ? { ...i, badge: 120 } : i)) } },
};

export const SinEtiquetas: Story = {
  name: "Solo iconos (estilo Instagram)",
  args: { showLabels: false, items: items.map((i) => (i.value === "avisos" ? { ...i, badge: 2 } : i)) },
  parameters: { en: { items: itemsEn.map((i) => (i.value === "avisos" ? { ...i, badge: 2 } : i)) } },
};

export const Interactiva: Story = {
  name: "Interactiva (Tiko)",
  render: (args) => {
    const [value, setValue] = useState("tickets");
    return <TabBar {...args} value={value} onValueChange={setValue} />;
  },
};
