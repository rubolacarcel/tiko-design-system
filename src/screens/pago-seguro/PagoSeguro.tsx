// Pantalla 9: hoja para confirmar y pagar el seguro elegido en la oferta.
import { useState } from "react";
import { CreditCard } from "lucide-react";
import { BottomSheet, Button, Checkbox, List, ListItem, useFormato, useTextos } from "../../index";
import { textos } from "./textos";

/** Cuota al mes y total de cada duración, en euros (los mismos que la oferta). */
const planes = {
  "1": { cuota: 4.99, total: 59.88 },
  "2": { cuota: 4.49, total: 107.76 },
} as const;

export interface PagoSeguroProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Duración elegida en la oferta: "1" o "2" años. */
  plan?: keyof typeof planes;
  /** Para qué es el seguro, con su artículo: «tu PlayStation 5 Slim». Por defecto, la PlayStation 5 de la demo. */
  para?: string;
  /** Se llama cuando el pago termina. */
  onPaid?: () => void;
  /** Dónde se abre la hoja (en Storybook, la pantalla del iPhone). */
  container?: HTMLElement | null;
}

export function PagoSeguro({ open, onOpenChange, plan = "1", para, onPaid, container }: PagoSeguroProps) {
  const t = useTextos(textos);
  const f = useFormato();
  const [acepto, setAcepto] = useState(false);
  const [pagando, setPagando] = useState(false);
  const cuota = t.alMes(f.precio(planes[plan].cuota));

  return (
    <BottomSheet open={open} onOpenChange={onOpenChange} container={container} title={t.titulo} description={t.descripcion(para ?? t.para)}>
      <div className="flex flex-col gap-stack-lg">
        <List header={t.resumen} footer={t.pie(f.precio(planes[plan].total))}>
          <ListItem title={t.seguro} value={t.coberturas} />
          <ListItem title={t.duracion} value={t.anos[plan]} />
          <ListItem title={t.cuota} value={cuota} />
          <ListItem title={t.empieza} value={t.hoy} />
        </List>

        <List header={t.pago}>
          <ListItem leading={<CreditCard className="size-icon-md text-content-brand" aria-hidden="true" />} title={t.tarjeta.titulo} subtitle={t.tarjeta.subtitulo} value={t.tarjeta.cambiar} onClick={() => {}} />
        </List>

        <Checkbox label={t.acepto.label} description={t.acepto.descripcion} checked={acepto} onCheckedChange={(v) => setAcepto(v === true)} required />

        <div className="pb-stack-sm">
          <Button
            size="lg"
            fullWidth
            disabled={!acepto}
            loading={pagando}
            onClick={() => {
              setPagando(true);
              setTimeout(() => onPaid?.(), 1200);
            }}
          >
            {t.pagar(cuota)}
          </Button>
        </div>
      </div>
    </BottomSheet>
  );
}
