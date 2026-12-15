import type { Meta, StoryObj } from "@storybook/react-vite";
import { ShieldCheck, Users } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./Card";
import { Badge } from "../badge";
import { Button } from "../button";
import { BrandLogo } from "../brand-logo";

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
          <CardDescription>El Corte Inglés · 28 nov 2026</CardDescription>
        </div>
        <Badge tone="success">En garantía</Badge>
      </CardHeader>
      <CardContent>
        <p className="text-body-sm text-content-muted">
          Garantía hasta el <span className="text-content-default">28 nov 2029</span>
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
        {/* Decorativo: el título ya dice "con Allianz". Cuando haya logo real, pásalo en src. */}
        <BrandLogo name="Allianz" decorative />
        <Badge tone="info" icon={<ShieldCheck />}>Recomendado</Badge>
      </CardHeader>
      <div className="flex flex-col gap-stack-xs">
        <CardTitle>Seguro de daños con Allianz</CardTitle>
        <CardDescription>Caídas y líquidos para tu PlayStation 5, durante 2 años.</CardDescription>
      </div>
      <CardContent>
        <p className="text-title-md text-content-default">4,99 €/mes</p>
        {/* Prueba social: dato real del número de contrataciones, nunca inventado. */}
        <p className="flex items-center gap-inline-xs text-body-sm text-content-success">
          <Users className="size-icon-sm shrink-0" aria-hidden="true" />
          +100 personas lo contrataron este mes
        </p>
      </CardContent>
      <CardFooter>
        <Button variant="ghost">Ahora no</Button>
        <Button>Ver planes</Button>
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
        <CardDescription>MediaMarkt · Garantía hasta 3 mar 2029</CardDescription>
      </a>
    </Card>
  ),
};
