// Pantalla 2: revisar los datos que Tiko ha detectado en el ticket antes de guardarlo.
import { useState } from "react";
import { FileText, Mail, Phone, ScanText } from "lucide-react";
import { Badge, Button, DatePicker, List, ListItem, NavigationBar, NavigationBarButton, Switch, TextField } from "../../index";

export interface RevisarTicketProps {
  /** De dónde viene el ticket: foto de un ticket en papel o captura/PDF de un pedido online. */
  origen?: "papel" | "online";
  onSave?: () => void;
  onBack?: () => void;
  /** Dónde se abre el selector de fecha (en Storybook, la pantalla del iPhone). */
  container?: HTMLElement | null;
}

// Datos de ejemplo que Tiko lee de cada tipo de ticket (inventados).
const leido = {
  papel: { producto: "PlayStation 5 Slim", tienda: "MediaMarkt", fecha: "2025-03-12", precio: "449,99 €", fin: "12 mar 2028" },
  online: { producto: "Xiaomi Smart Band 9", tienda: "Xiaomi Store", fecha: "2025-12-05", precio: "59,99 €", fin: "5 dic 2028" },
} as const;

export function RevisarTicket({ origen = "papel", onSave, onBack, container }: RevisarTicketProps) {
  const [saving, setSaving] = useState(false);
  const online = origen === "online";
  const datos = leido[origen];

  return (
    <>
      <NavigationBar
        variant="inline"
        title="Revisar ticket"
        backLabel={online ? "Compras" : "Cámara"}
        onBack={onBack}
        actions={online ? undefined : <NavigationBarButton label="Volver a escanear" icon={<ScanText />} onClick={onBack} />}
      />
      <main className="flex flex-1 flex-col gap-stack-lg overflow-auto px-screen-gutter pt-stack-md pb-safe-bottom">
        <div className="flex flex-col gap-stack-sm">
          <div>
            <Badge tone="success" icon={online ? <FileText /> : undefined}>
              {online ? "Datos leídos del pedido online" : "Datos leídos del ticket"}
            </Badge>
          </div>
          <p className="text-body-sm text-content-muted">Comprueba que todo está bien. Puedes corregir cualquier dato.</p>
        </div>

        <div className="flex flex-col gap-stack-md">
          <TextField label="Producto" defaultValue={datos.producto} required />
          <TextField label="Tienda" defaultValue={datos.tienda} hint={online ? "Detectada en la cabecera de la factura." : "Detectada por el logo del ticket."} />
          <DatePicker label="Fecha de compra" defaultValue={datos.fecha} sheetTitle="Fecha de compra" required container={container} />
          <TextField label="Precio" defaultValue={datos.precio} inputMode="decimal" />
          {online && (
            <>
              <TextField label="Número de pedido" defaultValue="ES-2512-0417731" />
              <TextField label="Número de factura" defaultValue="FES2C000000048213" hint="Te hará falta si reclamas a la tienda." />
            </>
          )}
        </div>

        {online && (
          <List header="Contacto de la tienda" footer="Lo guardamos con la compra para que puedas reclamar si algo falla.">
            <ListItem leading={<Mail className="size-icon-md text-content-brand" aria-hidden="true" />} title="Correo" subtitle="soporte@xiaomistore.example" />
            <ListItem leading={<Phone className="size-icon-md text-content-brand" aria-hidden="true" />} title="Teléfono" subtitle="900 000 000" />
          </List>
        )}

        <List header="Garantía" footer="En España, la garantía legal de un producto nuevo es de 3 años.">
          <ListItem title="Duración" value="3 años" />
          <ListItem title="Fin de la garantía" value={datos.fin} />
        </List>

        <div className="pb-stack-lg">
          <Switch label="Avisarme antes de que caduque" description="Te avisamos 30 días antes." defaultChecked />
        </div>
      </main>
      {/* El botón de guardar queda fijo abajo para que siempre se vea, sin tener que bajar. */}
      <div className="border-t border-line-default bg-surface-bar px-screen-gutter pt-stack-sm pb-safe-bottom backdrop-blur-material">
        <div className="pb-stack-sm">
          <Button
            size="lg"
            fullWidth
            loading={saving}
            onClick={() => {
              setSaving(true);
              onSave?.();
            }}
          >
            Guardar ticket
          </Button>
        </div>
      </div>
    </>
  );
}
