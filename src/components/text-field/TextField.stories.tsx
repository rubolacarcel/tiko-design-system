import type { Meta, StoryObj } from "@storybook/react-vite";
import { TextField } from "./TextField";

const meta = {
  title: "Componentes/TextField",
  component: TextField,
  args: { label: "Producto", placeholder: "Ej. PlayStation 5 Slim" },
  parameters: { docs: { description: { component: "Campo de texto de una línea. La etiqueta es obligatoria. Contrato: `contracts/text-field.json`." } } },
  decorators: [(Story) => <div className="max-w-mobile"><Story /></div>],
} satisfies Meta<typeof TextField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const ConAyuda: Story = { name: "Con ayuda", args: { label: "Tienda", defaultValue: "El Corte Inglés", hint: "La hemos leído del ticket. Corrígela si no es correcta." } };
export const ConError: Story = { name: "Con error", args: { label: "Precio", defaultValue: "abc", error: "Escribe un precio válido, por ejemplo 549,99." } };
export const Obligatorio: Story = { args: { label: "Fecha de compra", type: "date", required: true } };
export const Deshabilitado: Story = { args: { label: "Número de ticket", defaultValue: "0045-8812-2291", disabled: true } };

export const RevisarDatos: Story = {
  name: "Revisar datos detectados (Tiko)",
  render: () => (
    <form className="flex flex-col gap-stack-md">
      <TextField label="Producto" defaultValue="PlayStation 5 Slim" />
      <TextField label="Tienda" defaultValue="El Corte Inglés" hint="Detectada en el ticket." />
      <TextField label="Fecha de compra" type="date" defaultValue="2026-11-28" required />
      <TextField label="Precio (€)" inputMode="decimal" defaultValue="549,99" />
    </form>
  ),
};
