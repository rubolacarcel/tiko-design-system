// Pantalla 12: elegir de dónde viene el ticket (papel o pedido online) al pulsar «Añadir ticket».
import { ActionSheet, useTextos } from "../../index";
import { textos } from "./textos";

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
  const t = useTextos(textos);
  return (
    <ActionSheet
      open={open}
      onOpenChange={onOpenChange}
      container={container}
      title={t.titulo}
      message={t.pregunta}
      actions={[
        { label: t.papel, onSelect: onScan },
        { label: t.online, onSelect: onImport },
      ]}
    />
  );
}
