// Pantalla 9: hoja para confirmar y pagar el seguro elegido en la oferta.
import { useState } from "react";
import { CreditCard } from "lucide-react";
import { BottomSheet, Button, Checkbox, List, ListItem } from "../../index";

const planes = {
  "1": { duracion: "1 año", precio: "4,99 €/mes", total: "59,88 € el primer año" },
  "2": { duracion: "2 años", precio: "4,49 €/mes", total: "107,76 € en dos años" },
} as const;

export interface PagoSeguroProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Duración elegida en la oferta: "1" o "2" años. */
  plan?: keyof typeof planes;
  /** Para qué es el seguro, con su artículo: «tu PlayStation 5 Slim». */
  para?: string;
  /** Se llama cuando el pago termina. */
  onPaid?: () => void;
  /** Dónde se abre la hoja (en Storybook, la pantalla del iPhone). */
  container?: HTMLElement | null;
}

export function PagoSeguro({ open, onOpenChange, plan = "1", para = "tu PlayStation 5 Slim", onPaid, container }: PagoSeguroProps) {
  const [acepto, setAcepto] = useState(false);
  const [pagando, setPagando] = useState(false);
  const elegido = planes[plan];

  return (
    <BottomSheet open={open} onOpenChange={onOpenChange} container={container} title="Confirmar y pagar" description={`Protección total de Allianz para ${para}`}>
      <div className="flex flex-col gap-stack-lg">
        <List header="Resumen" footer={`Total: ${elegido.total}. Sin permanencia.`}>
          <ListItem title="Seguro" value="Daños, líquidos y robo" />
          <ListItem title="Duración" value={elegido.duracion} />
          <ListItem title="Cuota" value={elegido.precio} />
          <ListItem title="Empieza" value="Hoy" />
        </List>

        <List header="Pago">
          <ListItem leading={<CreditCard className="size-icon-md text-content-brand" aria-hidden="true" />} title="Visa terminada en 4242" subtitle="Tarjeta guardada en Tiko" value="Cambiar" onClick={() => {}} />
        </List>

        <Checkbox label="Acepto las condiciones del seguro" description="Contratas con Allianz Seguros. Puedes cancelarlo cuando quieras." checked={acepto} onCheckedChange={(v) => setAcepto(v === true)} required />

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
            Pagar {elegido.precio}
          </Button>
        </div>
      </div>
    </BottomSheet>
  );
}
