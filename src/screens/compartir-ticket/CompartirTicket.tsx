// Pantalla 8: compartir el ticket (por ejemplo, con quien te lo regaló o para una devolución).
import { useState } from "react";
import { Link, Mail, MessageCircle } from "lucide-react";
import { BottomSheet, Button, Checkbox, List, ListItem, TextField } from "../../index";

export interface CompartirTicketProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Dónde se abre la hoja (en Storybook, la pantalla del iPhone). */
  container?: HTMLElement | null;
}

export function CompartirTicket({ open, onOpenChange, container }: CompartirTicketProps) {
  const [enviando, setEnviando] = useState(false);

  return (
    <BottomSheet
      open={open}
      onOpenChange={onOpenChange}
      container={container}
      title="Compartir ticket"
      description="PlayStation 5 Slim · MediaMarkt · 12 mar 2025"
    >
      <div className="flex flex-col gap-stack-lg">
        <List header="Enviar por">
          <ListItem leading={<MessageCircle className="size-icon-md text-content-brand" aria-hidden="true" />} title="Mensajes" onClick={() => {}} />
          <ListItem leading={<Mail className="size-icon-md text-content-brand" aria-hidden="true" />} title="Correo" onClick={() => {}} />
          <ListItem leading={<Link className="size-icon-md text-content-brand" aria-hidden="true" />} title="Copiar enlace" subtitle="Caduca en 7 días" onClick={() => {}} />
        </List>

        <div className="flex flex-col gap-stack-md">
          <Checkbox label="Incluir la foto del ticket" defaultChecked />
          <Checkbox label="Ocultar el precio" description="Útil si es un regalo." />
        </div>

        <TextField label="Correo de destino" type="email" placeholder="nombre@ejemplo.com" autoComplete="email" />

        <Button
          size="lg"
          fullWidth
          loading={enviando}
          onClick={() => {
            setEnviando(true);
            setTimeout(() => onOpenChange?.(false), 1200);
          }}
        >
          Enviar ticket
        </Button>
      </div>
    </BottomSheet>
  );
}
