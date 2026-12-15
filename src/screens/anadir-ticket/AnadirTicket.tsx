// Pantalla 12: elegir de dónde viene el ticket (papel o pedido online) al pulsar «Añadir ticket».
import { ActionSheet } from "../../index";

export interface AnadirTicketProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Ticket en papel: abre la cámara. */
  onScan?: () => void;
  /** Captura de pantalla o PDF de un pedido online. */
  onImport?: () => void;
  /** Dónde se abre la hoja (en Storybook, la pantalla del iPhone). */
  container?: HTMLElement | null;
}

export function AnadirTicket({ open, onOpenChange, onScan = () => {}, onImport = () => {}, container }: AnadirTicketProps) {
  return (
    <ActionSheet
      open={open}
      onOpenChange={onOpenChange}
      container={container}
      title="Añadir ticket"
      message="¿Cómo tienes el ticket?"
      actions={[
        { label: "Escanear un ticket en papel", onSelect: onScan },
        { label: "Subir captura o PDF de un pedido online", onSelect: onImport },
      ]}
    />
  );
}
