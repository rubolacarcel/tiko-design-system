// Pantalla 1: escanear el ticket con la cámara.
import { useState } from "react";
import { CameraScanner, useTextos, type CameraScannerStatus } from "../../index";
import { textos } from "./textos";

export interface EscanearTicketProps {
  /** Estado inicial del escaneo. */
  initialStatus?: CameraScannerStatus;
  /** Se llama cuando el ticket se ha guardado y hay que pasar a revisar los datos. */
  onScanned?: () => void;
  onClose?: () => void;
}

export function EscanearTicket({ initialStatus = "searching", onScanned, onClose }: EscanearTicketProps) {
  const t = useTextos(textos);
  const [status, setStatus] = useState<CameraScannerStatus>(initialStatus);
  const [flash, setFlash] = useState(false);

  return (
    <CameraScanner
      preview={<img src={t.imagen} alt="" />}
      status={status}
      flash={flash}
      onFlashChange={setFlash}
      onPickFromGallery={() => setStatus("detected")}
      onClose={onClose}
      onCapture={() => {
        setStatus("capturing");
        onScanned?.();
      }}
    />
  );
}
