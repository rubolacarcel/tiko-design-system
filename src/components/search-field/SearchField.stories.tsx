import type { Meta, StoryObj } from "@storybook/react-vite";
import { SearchField } from "./SearchField";

const meta = {
  title: "Componentes/SearchField",
  component: SearchField,
  args: { label: "Buscar tickets", placeholder: "Producto o tienda" },
  parameters: {
    en: { label: "Search receipts", placeholder: "Product or store" },
    docs: { description: { component: "Buscador de iOS: campo gris con lupa y botón para borrar. Contrato: `contracts/search-field.json`." } },
  },
  decorators: [(Story) => <div className="max-w-mobile p-inset-md"><Story /></div>],
} satisfies Meta<typeof SearchField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const ConTexto: Story = { name: "Con texto", args: { defaultValue: "PlayStation" } };
