import type { Meta, StoryObj } from "@storybook/react-vite";
import { ShieldCheck, Users } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./Card";
import { Badge } from "../badge";
import { Button } from "../button";
import { BrandLogo } from "../brand-logo";
import { t } from "../../foundations/idioma-historias";

const meta = {
  title: "Componentes/Card",
  component: Card,
  argTypes: { variant: { control: "inline-radio", options: ["elevated", "outlined"] } },
  parameters: { docs: { description: { component: "Agrupa la información de un mismo objeto. Partes: CardHeader, CardTitle, CardDescription, CardContent, CardFooter. Contrato: `contracts/card.json`." } } },
  decorators: [(Story) => <div className="max-w-mobile bg-surface-subtle p-inset-md"><Story /></div>],
} satisfies Meta<typeof Card>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Producto: Story = {
  name: "Producto con garantía (Tiko)",
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <div className="flex flex-col gap-stack-xs">
          <CardTitle>PlayStation 5 Slim</CardTitle>
          <CardDescription>{t("El Corte Inglés · 28 nov 2026", "El Corte Inglés · Nov 28, 2026")}</CardDescription>
        </div>
        <Badge tone="success">{t("En garantía", "Under warranty")}</Badge>
      </CardHeader>
      <CardContent>
        <p className="text-body-sm text-content-muted">
          {t("Garantía hasta el ", "Warranty until ")}
          <span className="text-content-default">{t("28 nov 2029", "Nov 28, 2029")}</span>
        </p>
      </CardContent>
    </Card>
  ),
};

export const Outlined: Story = { ...Producto, name: "Outlined", args: { variant: "outlined" } };

export const OfertaDeSeguro: Story = {
  name: "Oferta de seguro (Tiko)",
  render: () => (
    <Card>
      <CardHeader>
        {/* Decorativo: el título ya dice "con Allianz". */}
        <BrandLogo name="Allianz" src="./logos/allianz.png" decorative />
        <Badge tone="info" icon={<ShieldCheck />}>{t("Recomendado", "Recommended")}</Badge>
      </CardHeader>
      <div className="flex flex-col gap-stack-xs">
        <CardTitle>{t("Seguro de daños con Allianz", "Damage cover with Allianz")}</CardTitle>
        <CardDescription>{t("Caídas y líquidos para tu PlayStation 5, durante 2 años.", "Drops and liquids for your PlayStation 5, for 2 years.")}</CardDescription>
      </div>
      <CardContent>
        <p className="text-title-md text-content-default">{t("4,99 €/mes", "€4.99/mo")}</p>
        {/* Prueba social: dato real del número de contrataciones, nunca inventado. */}
        <p className="flex items-center gap-inline-xs text-body-sm text-content-success">
          <Users className="size-icon-sm shrink-0" aria-hidden="true" />
          {t("+100 personas lo contrataron este mes", "100+ people got it this month")}
        </p>
      </CardContent>
      <CardFooter>
        <Button variant="ghost">{t("Ahora no", "Not now")}</Button>
        <Button>{t("Ver planes", "See plans")}</Button>
      </CardFooter>
    </Card>
  ),
};

export const Interactiva: Story = {
  name: "Interactiva (enlace)",
  render: () => (
    <Card interactive asChild variant="outlined">
      <a href="#detalle">
        <CardTitle>MacBook Pro 14"</CardTitle>
        <CardDescription>{t("MediaMarkt · Garantía hasta 3 mar 2029", "MediaMarkt · Warranty until Mar 3, 2029")}</CardDescription>
      </a>
    </Card>
  ),
};
