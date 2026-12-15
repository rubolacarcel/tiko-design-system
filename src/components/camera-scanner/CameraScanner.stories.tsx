import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { CameraScanner, type CameraScannerStatus } from "./CameraScanner";
import { IPhoneFrame } from "../../foundations/IPhoneFrame";

const ticket = <img src="./demo/ticket-camara.svg" alt="" />;

const meta = {
  title: "Componentes/CameraScanner",
  component: CameraScanner,
  args: { preview: ticket, status: "searching", onFlashChange: () => {}, onPickFromGallery: () => {} },
  parameters: {
    docs: {
      description: {
        component:
          "Vista de cámara para escanear un ticket. Siempre oscura. En el prototipo la imagen es un dibujo; en la app real sería el vídeo de la cámara. Contrato: `contracts/camera-scanner.json`.",
      },
    },
  },
  render: (args) => (
    <IPhoneFrame statusBar="light">
      <CameraScanner {...args} />
    </IPhoneFrame>
  ),
} satisfies Meta<typeof CameraScanner>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Buscando: Story = {};
export const Detectado: Story = { args: { status: "detected", flash: true } };
export const Guardando: Story = { args: { status: "capturing" } };

function Escaner() {
  const [status, setStatus] = useState<CameraScannerStatus>("detected");
  const [flash, setFlash] = useState(false);
  return (
    <IPhoneFrame statusBar="light">
      <CameraScanner
        preview={ticket}
        status={status}
        flash={flash}
        onFlashChange={setFlash}
        onPickFromGallery={() => {}}
        onCapture={() => {
          setStatus("capturing");
          setTimeout(() => setStatus("detected"), 1500);
        }}
      />
    </IPhoneFrame>
  );
}

export const Interactivo: Story = { name: "Interactivo (Tiko)", render: () => <Escaner /> };
