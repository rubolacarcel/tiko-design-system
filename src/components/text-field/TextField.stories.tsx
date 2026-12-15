import type { Meta, StoryObj } from "@storybook/react-vite";
import { TextField } from "./TextField";
import { t } from "../../foundations/idioma-historias";

const meta = {
  title: "Componentes/TextField",
  component: TextField,
  args: { label: "Producto", placeholder: "Ej. PlayStation 5 Slim" },
  parameters: {
    en: { label: "Product", placeholder: "e.g. PlayStation 5 Slim" },
    docs: { description: { component: "Campo de texto de una línea. La etiqueta es obligatoria. Contrato: `contracts/text-field.json`." } },
  },
  decorators: [(Story) => <div className="max-w-mobile"><Story /></div>],
} satisfies Meta<typeof TextField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const ConAyuda: Story = { name: "Con ayuda", args: { label: "Tienda", defaultValue: "El Corte Inglés", hint: "La hemos leído del ticket. Corrígela si no es correcta." }, parameters: { en: { label: "Store", hint: "We read it from the receipt. Fix it if it’s wrong." } } };
export const ConError: Story = { name: "Con error", args: { label: "Precio", defaultValue: "abc", error: "Escribe un precio válido, por ejemplo 549,99." }, parameters: { en: { label: "Price", error: "Enter a valid price, for example 549.99." } } };
export const Obligatorio: Story = { args: { label: "Fecha de compra", type: "date", required: true }, parameters: { en: { label: "Purchase date" } } };
export const Deshabilitado: Story = { args: { label: "Número de ticket", defaultValue: "0045-8812-2291", disabled: true }, parameters: { en: { label: "Receipt number" } } };

export const RevisarDatos: Story = {
  name: "Revisar datos detectados (Tiko)",
  render: () => (
    <form className="flex flex-col gap-stack-md">
      <TextField label={t("Producto", "Product")} defaultValue="PlayStation 5 Slim" />
      <TextField label={t("Tienda", "Store")} defaultValue="El Corte Inglés" hint={t("Detectada en el ticket.", "Detected on the receipt.")} />
      <TextField label={t("Fecha de compra", "Purchase date")} type="date" defaultValue="2026-11-28" required />
      <TextField label={t("Precio (€)", "Price (€)")} inputMode="decimal" defaultValue={t("549,99", "549.99")} />
    </form>
  ),
};
