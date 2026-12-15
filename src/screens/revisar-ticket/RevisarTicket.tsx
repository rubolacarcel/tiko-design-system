// Pantalla 2: revisar los datos que Tiko ha detectado en el ticket antes de guardarlo.
import { useState } from "react";
import { FileText, Mail, Phone, ScanText } from "lucide-react";
import { Badge, Button, Checkbox, DatePicker, List, ListItem, NavigationBar, NavigationBarButton, Switch, TextField } from "../../index";

export interface RevisarTicketProps {
  /** De dónde viene el ticket: foto de un ticket en papel o captura/PDF de un pedido online. */
  origen?: "papel" | "online";
  /** Artículos leídos del ticket o pedido. Con más de uno, cada artículo elegido se guarda como una compra aparte, con su garantía. */
  articulos?: { producto: string; precio: string }[];
  /** Se llama al guardar, con los artículos elegidos. */
  onSave?: (productos: string[]) => void;
  onBack?: () => void;
  /** Dónde se abre el selector de fecha (en Storybook, la pantalla del iPhone). */
  container?: HTMLElement | null;
}

// Datos de ejemplo que Tiko lee de cada tipo de ticket (inventados).
const leido = {
  papel: { tienda: "MediaMarkt", fecha: "2025-03-12", fin: "12 mar 2028" },
  online: { tienda: "Xiaomi Store", fecha: "2025-12-05", fin: "5 dic 2028" },
} as const;

// Artículos de ejemplo de cada tipo de ticket: un ticket en papel con uno y un pedido online con dos.
const articulosDeEjemplo = {
  papel: [{ producto: "PlayStation 5 Slim", precio: "449,99 €" }],
  online: [
    { producto: "Xiaomi Smart Band 9", precio: "59,99 €" },
    { producto: "Xiaomi Redmi Buds 6", precio: "39,99 €" },
  ],
};

export function RevisarTicket({ origen = "papel", articulos, onSave, onBack, container }: RevisarTicketProps) {
  const [saving, setSaving] = useState(false);
  const online = origen === "online";
  const datos = leido[origen];
  const lista = articulos ?? articulosDeEjemplo[origen];
  const varios = lista.length > 1;
  const [elegidos, setElegidos] = useState<string[]>(() => lista.map((a) => a.producto));
  const elegir = (producto: string, si: boolean) => setElegidos((e) => (si ? [...e, producto] : e.filter((p) => p !== producto)));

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
          {!varios && <TextField label="Producto" defaultValue={lista[0].producto} required />}
          <TextField label="Tienda" defaultValue={datos.tienda} hint={online ? "Detectada en la cabecera de la factura." : "Detectada por el logo del ticket."} />
          <DatePicker label="Fecha de compra" defaultValue={datos.fecha} sheetTitle="Fecha de compra" required container={container} />
          {!varios && <TextField label="Precio" defaultValue={lista[0].precio} inputMode="decimal" />}
          {online && (
            <>
              <TextField label="Número de pedido" defaultValue="ES-2512-0417731" />
              <TextField label="Número de factura" defaultValue="FES2C000000048213" hint="Te hará falta si reclamas a la tienda." />
            </>
          )}
        </div>

        {varios && (
          <div className="flex flex-col gap-stack-sm">
            <div className="flex flex-col gap-stack-xs">
              <h2 className="text-title-sm text-content-default">Artículos del pedido ({lista.length})</h2>
              <p className="text-body-sm text-content-muted">Cada artículo elegido se guarda como una compra aparte, con su propia garantía.</p>
            </div>
            <div className="flex flex-col gap-stack-md">
              {lista.map((a) => (
                <Checkbox
                  key={a.producto}
                  label={a.producto}
                  description={`${a.precio} · garantía hasta el ${datos.fin}`}
                  checked={elegidos.includes(a.producto)}
                  onCheckedChange={(v) => elegir(a.producto, v === true)}
                />
              ))}
            </div>
          </div>
        )}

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
            disabled={elegidos.length === 0}
            onClick={() => {
              setSaving(true);
              onSave?.(lista.map((a) => a.producto).filter((p) => elegidos.includes(p)));
            }}
          >
            {varios ? (elegidos.length === 1 ? "Guardar 1 compra" : `Guardar ${elegidos.length} compras`) : "Guardar ticket"}
          </Button>
        </div>
      </div>
    </>
  );
}
