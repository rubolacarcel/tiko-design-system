import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { DatePicker, formatDate } from "./DatePicker";
import { IPhoneFrame } from "../../foundations/IPhoneFrame";
import { useIdioma } from "../../i18n";
import { t } from "../../foundations/idioma-historias";

const meta = {
  title: "Componentes/DatePicker",
  component: DatePicker,
  args: { label: "Fecha de compra", defaultValue: "2025-03-12" },
  parameters: {
    en: { label: "Purchase date" },
    docs: { description: { component: "Campo de fecha con el selector de ruedas de iOS. Al tocarlo sube una hoja con día, mes y año; la fecha cambia al pulsar OK. Basado en Radix Dialog. Contrato: `contracts/date-picker.json`." } },
  },
  decorators: [(Story) => <div className="max-w-mobile p-inset-md"><Story /></div>],
} satisfies Meta<typeof DatePicker>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const SinFecha: Story = { name: "Sin fecha", args: { defaultValue: undefined } };
export const ConAyuda: Story = { name: "Con ayuda", args: { hint: "La que aparece en el ticket.", required: true }, parameters: { en: { hint: "The one printed on the receipt." } } };
export const ConError: Story = { name: "Con error", args: { error: "La fecha no puede ser futura." }, parameters: { en: { error: "The date can’t be in the future." } } };
export const Desactivado: Story = { args: { disabled: true } };

function EnElIPhone() {
  const idioma = useIdioma();
  const [fecha, setFecha] = useState("2025-03-12");
  return (
    <IPhoneFrame>
      {(screen) => (
        <div className="flex flex-col gap-stack-md px-screen-gutter pt-safe-top">
          <DatePicker label={t("Fecha de compra", "Purchase date")} value={fecha} onValueChange={setFecha} required container={screen} />
          <p className="text-body-sm text-content-muted">
            {t("Elegida: ", "Selected: ")}
            {formatDate(fecha, idioma)}
          </p>
        </div>
      )}
    </IPhoneFrame>
  );
}
export const EnIPhone: Story = { name: "En el iPhone", render: () => <EnElIPhone />, decorators: [(Story) => <Story />] };
