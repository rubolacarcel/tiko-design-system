import type { Meta, StoryObj } from "@storybook/react-vite";
import { SegmentedControl } from "./SegmentedControl";

const meta = {
  title: "Componentes/SegmentedControl",
  component: SegmentedControl,
  args: {
    label: "Filtrar tickets",
    items: [
      { value: "todos", label: "Todos" },
      { value: "garantia", label: "En garantía" },
      { value: "caducados", label: "Caducados" },
    ],
  },
  parameters: {
    en: {
      label: "Filter receipts",
      items: [
        { value: "todos", label: "All" },
        { value: "garantia", label: "Under warranty" },
        { value: "caducados", label: "Expired" },
      ],
    },
    docs: { description: { component: "Control segmentado de iOS para cambiar entre vistas o filtros de una pantalla. Basado en Radix ToggleGroup. Contrato: `contracts/segmented-control.json`." } },
  },
  decorators: [(Story) => <div className="max-w-mobile p-inset-md"><Story /></div>],
} satisfies Meta<typeof SegmentedControl>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const DosOpciones: Story = {
  name: "Dos opciones",
  args: { label: "Vista", items: [{ value: "lista", label: "Lista" }, { value: "calendario", label: "Calendario" }], defaultValue: "calendario" },
  parameters: { en: { label: "View", items: [{ value: "lista", label: "List" }, { value: "calendario", label: "Calendar" }] } },
};
export const AnchoAjustado: Story = { name: "Ancho ajustado", args: { fullWidth: false } };
