import type { Meta, StoryObj } from "@storybook/react-vite";
import { BottomSheet } from "./BottomSheet";
import { Button } from "../button";
import { List, ListItem } from "../list";
import { BrandLogo } from "../brand-logo";
import { IPhoneFrame } from "../../foundations/IPhoneFrame";

const meta = {
  title: "Componentes/BottomSheet",
  component: BottomSheet,
  args: { title: "Protege tu PlayStation 5", description: "Elige un seguro. Puedes cancelarlo cuando quieras." },
  parameters: {
    docs: {
      description: {
        component:
          "Hoja inferior de iOS para una tarea corta sin salir de la pantalla. Basada en Radix Dialog. Contrato: `contracts/bottom-sheet.json`.",
      },
    },
  },
} satisfies Meta<typeof BottomSheet>;
export default meta;
type Story = StoryObj<typeof meta>;

const planes = (
  <List>
    <ListItem leading={<BrandLogo name="Allianz" src="./logos/allianz.png" size="sm" decorative />} title="Allianz" subtitle="Daños y líquidos · 4,99 €/mes" onClick={() => {}} />
    <ListItem leading={<BrandLogo name="Mapfre" size="sm" decorative />} title="Mapfre" subtitle="Daños y robo · 6,50 €/mes" onClick={() => {}} />
  </List>
);

export const Default: Story = {
  args: { trigger: <Button>Ver planes</Button>, children: planes },
  decorators: [(Story) => <div className="p-inset-md"><Story /></div>],
};

export const EnUnIPhone: Story = {
  name: "En un iPhone (Tiko)",
  render: (args) => (
    <IPhoneFrame>
      {(screen) => (
        <div className="flex flex-1 items-center justify-center">
          <BottomSheet {...args} defaultOpen container={screen}>
            {planes}
            <Button fullWidth size="lg">Contratar con Allianz</Button>
          </BottomSheet>
        </div>
      )}
    </IPhoneFrame>
  ),
};
