import type { Meta, StoryObj } from "@storybook/react-vite";
import { Camera, ChevronRight, Flashlight, Share2, Trash2 } from "lucide-react";
import { Button } from "./Button";
import { t } from "../../foundations/idioma-historias";

const meta = {
  title: "Componentes/Button",
  component: Button,
  args: { children: "Escanear ticket" },
  argTypes: {
    variant: { control: "inline-radio", options: ["primary", "secondary", "gray", "ghost", "glass", "danger"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    iconStart: { control: false },
    iconEnd: { control: false },
  },
  parameters: {
    en: { children: "Scan receipt" },
    docs: { description: { component: "Lanza una acción. Solo un `primary` por pantalla o grupo de acciones. Contrato: `contracts/button.json`." } },
  },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};
export const Secondary: Story = { args: { variant: "secondary", children: "Añadir manualmente" }, parameters: { en: { children: "Add manually" } } };
export const Ghost: Story = { args: { variant: "ghost", children: "Ver ticket original" }, parameters: { en: { children: "View original receipt" } } };
export const Danger: Story = { args: { variant: "danger", children: "Eliminar compra", iconStart: <Trash2 /> }, parameters: { en: { children: "Delete purchase" } } };

export const Gray: Story = { args: { variant: "gray", children: "Compartir ticket", iconStart: <Share2 /> }, parameters: { en: { children: "Share receipt" } } };
export const Glass: Story = {
  args: { variant: "glass", children: "Linterna", iconStart: <Flashlight /> },
  parameters: { en: { children: "Flashlight" } },
  render: (args) => (
    <div className="relative isolate flex items-center justify-center overflow-hidden rounded-container bg-media-backdrop p-inset-xl">
      <img src="./demo/ticket-camara.svg" alt="" className="absolute inset-none -z-10 size-full object-cover" />
      <Button {...args} />
    </div>
  ),
};

/** Los seis estilos, como en la HIG de iOS 26. Glass se ve encima de una imagen. */
export const EstilosDeIOS: Story = {
  name: "Estilos de iOS",
  render: () => {
    const estilos = [
      ["primary", "Filled"],
      ["secondary", "Tinted"],
      ["gray", "Gray"],
      ["ghost", "Plain"],
      ["danger", t("Destructivo", "Destructive")],
    ] as const;
    return (
      <div className="flex flex-col gap-stack-lg">
        <div className="grid grid-cols-3 items-center gap-stack-md">
          {estilos.map(([variant, nombre]) => (
            <div key={variant} className="contents">
              <span className="text-footnote text-content-muted">{nombre}</span>
              <Button variant={variant} size="lg">{t("Guardar", "Save")}</Button>
              <Button variant={variant} size="sm">{t("Guardar", "Save")}</Button>
            </div>
          ))}
        </div>
        <div className="relative isolate flex items-center justify-center gap-inline-md overflow-hidden rounded-container bg-media-backdrop p-inset-xl">
          <img src="./demo/ticket-camara.svg" alt="" className="absolute inset-none -z-10 size-full object-cover" />
          <Button variant="glass" size="lg" iconStart={<Flashlight />}>Glass</Button>
          <Button variant="glass" size="sm">{t("Cancelar", "Cancel")}</Button>
        </div>
      </div>
    );
  },
};

export const Tamaños: Story = {
  render: (args) => (
    <div className="flex items-center gap-inline-md">
      <Button {...args} size="sm">{t("Pequeño", "Small")}</Button>
      <Button {...args} size="md">{t("Mediano", "Medium")}</Button>
      <Button {...args} size="lg">{t("Grande", "Large")}</Button>
    </div>
  ),
};

export const ConIconos: Story = {
  name: "Con iconos",
  render: (args) => (
    <div className="flex flex-wrap items-center gap-inline-md">
      <Button {...args} iconStart={<Camera />}>{t("Escanear ticket", "Scan receipt")}</Button>
      <Button {...args} variant="secondary" iconStart={<Share2 />}>{t("Compartir", "Share")}</Button>
      <Button {...args} variant="ghost" iconEnd={<ChevronRight />}>{t("Ver detalles", "View details")}</Button>
    </div>
  ),
};

export const Estados: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-inline-md">
      <Button {...args}>{t("Reposo", "Default")}</Button>
      <Button {...args} loading>{t("Guardando", "Saving")}</Button>
      <Button {...args} disabled>{t("Deshabilitado", "Disabled")}</Button>
    </div>
  ),
};

export const AnchoCompletoMovil: Story = {
  name: "Ancho completo (móvil)",
  args: { size: "lg", fullWidth: true, iconStart: <Camera /> },
  render: (args) => (
    <div className="flex max-w-mobile flex-col gap-stack-sm">
      <Button {...args} />
      <Button variant="ghost" fullWidth>{t("Subir desde la galería", "Upload from library")}</Button>
    </div>
  ),
};

export const ComoEnlace: Story = {
  name: "Como enlace (asChild)",
  render: () => (
    <Button asChild variant="secondary">
      <a href="#garantia">{t("Ver garantía", "View warranty")}</a>
    </Button>
  ),
};
