import type { Meta, StoryObj } from "@storybook/react-vite";
import { Bell, CalendarClock, Cloud, FileText, Globe, Mail, Moon, ShieldCheck, Store } from "lucide-react";
import { List, ListItem } from "./List";
import { Badge } from "../badge";
import { BrandLogo } from "../brand-logo";
import { t } from "../../foundations/idioma-historias";

const meta = {
  title: "Componentes/List",
  component: List,
  args: { header: "Garantía", children: null },
  parameters: {
    en: { header: "Warranty" },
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
    <List {...args} footer={t("La garantía legal en España es de 3 años para productos comprados desde 2022.", "In Spain, the legal warranty is 3 years for products bought since 2022.")}>
      <ListItem title={t("Tienda", "Store")} value="MediaMarkt" />
      <ListItem title={t("Fecha de compra", "Purchase date")} value={t("12 mar 2025", "Mar 12, 2025")} />
      <ListItem title={t("Fin de la garantía", "Warranty ends")} trailing={<Badge tone="success">{t("mar 2027", "Mar 2027")}</Badge>} />
    </List>
  ),
};

export const ConIconos: Story = {
  name: "Con iconos y navegación",
  render: () => (
    <List header={t("Ticket", "Receipt")}>
      <ListItem leading={<FileText className="size-icon-lg text-content-brand" />} title={t("Ver ticket original", "View original receipt")} onClick={() => {}} />
      <ListItem leading={<Store className="size-icon-lg text-content-brand" />} title={t("Tienda", "Store")} subtitle="MediaMarkt Castellana, Madrid" onClick={() => {}} />
      <ListItem leading={<CalendarClock className="size-icon-lg text-content-brand" />} title={t("Avisarme", "Remind me")} value={t("30 días antes", "30 days before")} onClick={() => {}} />
      <ListItem leading={<Bell className="size-icon-lg text-content-brand" />} title={t("Avisos de ofertas", "Offer alerts")} value={t("Activados", "On")} onClick={() => {}} />
    </List>
  ),
};

export const IconosDeColor: Story = {
  name: "Iconos de color (como Ajustes de iOS)",
  render: () => (
    <div className="flex flex-col gap-stack-lg">
      <List header={t("Tus tickets", "Your receipts")}>
        <ListItem icon={<Mail />} iconTone="sky" title={t("Importar del correo", "Import from email")} value="Gmail" onClick={() => {}} />
        <ListItem icon={<Cloud />} iconTone="blue" title={t("Copia en iCloud", "iCloud backup")} value={t("Activada", "On")} onClick={() => {}} />
        <ListItem icon={<ShieldCheck />} iconTone="green" title={t("Mis seguros", "My insurance")} value="1" onClick={() => {}} />
      </List>
      <List header={t("Preferencias", "Preferences")}>
        <ListItem icon={<Bell />} iconTone="red" title={t("Avisos", "Alerts")} onClick={() => {}} />
        <ListItem icon={<Globe />} iconTone="gray" title={t("Idioma", "Language")} value={t("Español", "English")} onClick={() => {}} />
        <ListItem icon={<Moon />} iconTone="violet" title={t("Apariencia", "Appearance")} value={t("Automática", "Automatic")} onClick={() => {}} />
      </List>
    </div>
  ),
};

export const ConLogos: Story = {
  name: "Con logos de marcas (Tiko)",
  render: () => (
    <List header={t("Protege tu PlayStation 5", "Protect your PlayStation 5")}>
      <ListItem leading={<BrandLogo name="Allianz" src="./logos/allianz.png" size="sm" decorative />} title="Allianz" subtitle={t("Daños y líquidos · 4,99 €/mes", "Damage and liquids · €4.99/mo")} onClick={() => {}} />
      <ListItem leading={<BrandLogo name="Mapfre" size="sm" decorative />} title="Mapfre" subtitle={t("Daños y robo · 6,50 €/mes", "Damage and theft · €6.50/mo")} onClick={() => {}} />
    </List>
  ),
};

export const Destructiva: Story = {
  render: () => (
    <List>
      <ListItem title={t("Eliminar ticket", "Delete receipt")} destructive onClick={() => {}} />
    </List>
  ),
};

export const Avisos: Story = {
  name: "Avisos (hora, sin leer y mensaje en dos líneas)",
  render: () => (
    <List header={t("Hoy", "Today")}>
      <ListItem
        leading={<BrandLogo name="Apple Store" src="./logos/apple.png" size="md" decorative />}
        title={t("Tu garantía caduca en 19 días", "Your warranty expires in 19 days")}
        meta="9:41"
        unread
        subtitle={t("AirPods Pro: la garantía termina el 3 ene 2026. Revisa que funcionan bien antes de esa fecha.", "AirPods Pro: the warranty ends on Jan 3, 2026. Check they work properly before then.")}
        subtitleLines={2}
        chevron={false}
        onClick={() => {}}
      />
      <ListItem
        leading={<BrandLogo name="Amazon" src="./logos/amazon.png" size="md" decorative />}
        title={t("Ticket guardado: iPhone 16", "Receipt saved: iPhone 16")}
        meta={t("Ayer", "Yesterday")}
        subtitle={t("Hemos encontrado 3 años de garantía. Te avisaremos antes de que termine.", "We found a 3-year warranty. We’ll remind you before it ends.")}
        subtitleLines={2}
        chevron={false}
        onClick={() => {}}
      />
    </List>
  ),
};
