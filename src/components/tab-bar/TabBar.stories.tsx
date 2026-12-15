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

const meta = {
  title: "Componentes/TabBar",
  component: TabBar,
  args: { items, value: "tickets" },
  parameters: {
    docs: {
      description: {
        component:
          "Barra de pestañas de iOS para moverse entre las secciones principales. Entre 2 y 5 pestañas. Contrato: `contracts/tab-bar.json`.",
      },
    },
  },
  decorators: [(Story) => <div className="max-w-mobile bg-surface-subtle"><Story /></div>],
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
};

export const Interactiva: Story = {
  name: "Interactiva (Tiko)",
  render: (args) => {
    const [value, setValue] = useState("tickets");
    return <TabBar {...args} value={value} onValueChange={setValue} />;
  },
};
