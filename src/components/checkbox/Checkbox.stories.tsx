import type { Meta, StoryObj } from "@storybook/react-vite";
import { Checkbox } from "./Checkbox";

const meta = {
  title: "Componentes/Checkbox",
  component: Checkbox,
  args: { label: "Guardar el ticket en mi cuenta" },
  parameters: {
    en: { label: "Save the receipt to my account" },
    docs: { description: { component: "Opción independiente o selección múltiple. Para un ajuste que se aplica al instante, usa Switch. Contrato: `contracts/checkbox.json`." } },
  },
} satisfies Meta<typeof Checkbox>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Marcado: Story = { args: { defaultChecked: true } };
export const Indeterminado: Story = { args: { checked: "indeterminate", label: "Seleccionar todas" }, parameters: { en: { label: "Select all" } } };
export const ConDescripcion: Story = {
  name: "Con descripción",
  args: { label: "Añadir seguro de daños", description: "Cubre caídas y líquidos durante 2 años." },
  parameters: { en: { label: "Add damage cover", description: "Covers drops and liquids for 2 years." } },
};
export const Deshabilitado: Story = { args: { disabled: true } };
