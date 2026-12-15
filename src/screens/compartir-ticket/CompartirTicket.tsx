// Pantalla 8: compartir el ticket (por ejemplo, con quien te lo regaló o para una devolución).
import { useState } from "react";
import { Link, Mail, MessageCircle } from "lucide-react";
import { BottomSheet, Button, Checkbox, List, ListItem, TextField, useFormato, useTextos } from "../../index";
import { textos } from "./textos";

export interface CompartirTicketProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Dónde se abre la hoja (en Storybook, la pantalla del iPhone). */
  container?: HTMLElement | null;
  /** Compra que se comparte: producto, tienda y fecha (ISO). Por defecto, la PlayStation 5 de la demo. */
  compra?: { producto: string; tienda: string; fechaCompra: string };
}

export function CompartirTicket({ open, onOpenChange, container, compra: dada }: CompartirTicketProps) {
  const t = useTextos(textos);
  const compra = dada ?? t.ejemplo;
  const f = useFormato();
  const [enviando, setEnviando] = useState(false);

  return (
    <BottomSheet
      open={open}
      onOpenChange={onOpenChange}
      container={container}
      title={t.titulo}
      description={`${compra.producto} · ${compra.tienda} · ${f.fecha(compra.fechaCompra)}`}
    >
      <div className="flex flex-col gap-stack-lg">
        <List header={t.enviarPor}>
          <ListItem leading={<MessageCircle className="size-icon-md text-content-brand" aria-hidden="true" />} title={t.mensajes} onClick={() => {}} />
          <ListItem leading={<Mail className="size-icon-md text-content-brand" aria-hidden="true" />} title={t.correo} onClick={() => {}} />
          <ListItem leading={<Link className="size-icon-md text-content-brand" aria-hidden="true" />} title={t.copiarEnlace.titulo} subtitle={t.copiarEnlace.subtitulo} onClick={() => {}} />
        </List>

        <div className="flex flex-col gap-stack-md">
          <Checkbox label={t.incluirFoto} defaultChecked />
          <Checkbox label={t.ocultarPrecio.label} description={t.ocultarPrecio.descripcion} />
        </div>

        <TextField label={t.correoDestino.label} type="email" placeholder={t.correoDestino.placeholder} autoComplete="email" />

        <Button
          size="lg"
          fullWidth
          loading={enviando}
          onClick={() => {
            setEnviando(true);
            setTimeout(() => onOpenChange?.(false), 1200);
          }}
        >
          {t.enviar}
        </Button>
      </div>
    </BottomSheet>
  );
}
