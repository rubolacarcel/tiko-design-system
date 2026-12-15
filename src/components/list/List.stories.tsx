import type { Meta, StoryObj } from "@storybook/react-vite";
import { Bell, CalendarClock, FileText, Store } from "lucide-react";
import { List, ListItem } from "./List";
import { Badge } from "../badge";
import { BrandLogo } from "../brand-logo";

const meta = {
  title: "Componentes/List",
  component: List,
  args: { header: "Garantía", children: null },
  parameters: {
    docs: {
      description: {
        component:
          "Lista agrupada de iOS (como Ajustes). `List` es la sección; `ListItem` cada fila. Contrato: `contracts/list.json`.",
      },
    },
  },
  decorators: [(Story) => <div className="max-w-mobile bg-surface-subtle p-inset-md"><Story /></div>],
} satisfies Meta<typeof List>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <List {...args} footer="La garantía legal en España es de 3 años para productos comprados desde 2022.">
      <ListItem title="Tienda" value="MediaMarkt" />
      <ListItem title="Fecha de compra" value="12 mar 2025" />
      <ListItem title="Fin de la garantía" trailing={<Badge tone="success">mar 2027</Badge>} />
    </List>
  ),
};

export const ConIconos: Story = {
  name: "Con iconos y navegación",
  render: () => (
    <List header="Ticket">
      <ListItem leading={<FileText className="size-icon-lg text-content-brand" />} title="Ver ticket original" onClick={() => {}} />
      <ListItem leading={<Store className="size-icon-lg text-content-brand" />} title="Tienda" subtitle="MediaMarkt Castellana, Madrid" onClick={() => {}} />
      <ListItem leading={<CalendarClock className="size-icon-lg text-content-brand" />} title="Avisarme" value="30 días antes" onClick={() => {}} />
      <ListItem leading={<Bell className="size-icon-lg text-content-brand" />} title="Avisos de ofertas" value="Activados" onClick={() => {}} />
    </List>
  ),
};

export const ConLogos: Story = {
  name: "Con logos de marcas (Tiko)",
  render: () => (
    <List header="Protege tu PlayStation 5">
      <ListItem leading={<BrandLogo name="Allianz" src="./logos/allianz.png" size="sm" decorative />} title="Allianz" subtitle="Daños y líquidos · 4,99 €/mes" onClick={() => {}} />
      <ListItem leading={<BrandLogo name="Mapfre" size="sm" decorative />} title="Mapfre" subtitle="Daños y robo · 6,50 €/mes" onClick={() => {}} />
    </List>
  ),
};

export const Destructiva: Story = {
  render: () => (
    <List>
      <ListItem title="Eliminar ticket" destructive onClick={() => {}} />
    </List>
  ),
};
