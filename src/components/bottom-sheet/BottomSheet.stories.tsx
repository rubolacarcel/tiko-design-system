import type { Meta, StoryObj } from "@storybook/react-vite";
import { BottomSheet } from "./BottomSheet";
import { Button } from "../button";
import { List, ListItem } from "../list";
import { BrandLogo } from "../brand-logo";
import { IPhoneFrame } from "../../foundations/IPhoneFrame";
import { t } from "../../foundations/idioma-historias";

const meta = {
  title: "Componentes/BottomSheet",
  component: BottomSheet,
  args: { title: "Protege tu PlayStation 5", description: "Elige un seguro. Puedes cancelarlo cuando quieras." },
  parameters: {
    en: { title: "Protect your PlayStation 5", description: "Choose a plan. You can cancel anytime." },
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

const Planes = () => (
  <List>
    <ListItem leading={<BrandLogo name="Allianz" src="./logos/allianz.png" size="sm" decorative />} title="Allianz" subtitle={t("Daños y líquidos · 4,99 €/mes", "Damage and liquids · €4.99/mo")} onClick={() => {}} />
    <ListItem leading={<BrandLogo name="Mapfre" size="sm" decorative />} title="Mapfre" subtitle={t("Daños y robo · 6,50 €/mes", "Damage and theft · €6.50/mo")} onClick={() => {}} />
  </List>
);

export const Default: Story = {
  render: (args) => (
    <BottomSheet {...args} trigger={<Button>{t("Ver planes", "See plans")}</Button>}>
      <Planes />
    </BottomSheet>
  ),
  decorators: [(Story) => <div className="p-inset-md"><Story /></div>],
};

export const EnUnIPhone: Story = {
  name: "En un iPhone (Tiko)",
  render: (args) => (
    <IPhoneFrame>
      {(screen) => (
        <div className="flex flex-1 items-center justify-center">
          <BottomSheet {...args} defaultOpen container={screen}>
            <Planes />
            <Button fullWidth size="lg">{t("Contratar con Allianz", "Get it with Allianz")}</Button>
          </BottomSheet>
        </div>
      )}
    </IPhoneFrame>
  ),
};
