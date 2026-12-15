// Pantalla 2: revisar los datos que Tiko ha detectado en el ticket antes de guardarlo.
import { useState } from "react";
import { FileText, Mail, Phone, ScanText } from "lucide-react";
import { Badge, Button, Checkbox, DatePicker, List, ListItem, NavigationBar, NavigationBarButton, Switch, TextField, useFormato, useTextos } from "../../index";
import { textos } from "./textos";

export interface RevisarTicketProps {
  /** De dónde viene el ticket: foto de un ticket en papel o captura/PDF de un pedido online. */
  origen?: "papel" | "online";
  /** Artículos leídos del ticket o pedido (precio en euros). Con más de uno, cada artículo elegido se guarda como una compra aparte, con su garantía. */
  articulos?: { producto: string; precio: number }[];
  /** Se llama al guardar, con los artículos elegidos. */
  onSave?: (productos: string[]) => void;
  onBack?: () => void;
  /** Dónde se abre el selector de fecha (en Storybook, la pantalla del iPhone). */
  container?: HTMLElement | null;
}

export function RevisarTicket({ origen = "papel", articulos, onSave, onBack, container }: RevisarTicketProps) {
  const t = useTextos(textos);
  const f = useFormato();
  const [saving, setSaving] = useState(false);
  const online = origen === "online";
  const datos = t.leido[origen];
  const pedido = t.leido.online;
  const lista = articulos ?? t.articulos[origen];
  const varios = lista.length > 1;
  const [elegidos, setElegidos] = useState<string[]>(() => lista.map((a) => a.producto));
  const elegir = (producto: string, si: boolean) => setElegidos((e) => (si ? [...e, producto] : e.filter((p) => p !== producto)));

  return (
    <>
      <NavigationBar
        variant="inline"
        title={t.titulo}
        backLabel={online ? t.volverOnline : t.volverPapel}
        onBack={onBack}
        actions={online ? undefined : <NavigationBarButton label={t.reescanear} icon={<ScanText />} onClick={onBack} />}
      />
      <main className="flex flex-1 flex-col gap-stack-lg overflow-auto px-screen-gutter pt-stack-md pb-safe-bottom">
        <div className="flex flex-col gap-stack-sm">
          <div>
            <Badge tone="success" icon={online ? <FileText /> : undefined}>
              {online ? t.leidoOnline : t.leidoPapel}
            </Badge>
          </div>
          <p className="text-body-sm text-content-muted">{t.comprueba}</p>
        </div>

        <div className="flex flex-col gap-stack-md">
          {!varios && <TextField label={t.producto} defaultValue={lista[0].producto} required />}
          <TextField label={t.tienda} defaultValue={datos.tienda} hint={online ? t.tiendaOnline : t.tiendaPapel} />
          <DatePicker label={t.fechaCompra} defaultValue={datos.fecha} sheetTitle={t.fechaCompra} required container={container} />
          {!varios && <TextField label={t.precio} defaultValue={f.precio(lista[0].precio)} inputMode="decimal" />}
          {online && (
            <>
              <TextField label={t.numeroPedido} defaultValue={pedido.numeroPedido} />
              <TextField label={t.numeroFactura} defaultValue={pedido.numeroFactura} hint={t.facturaNota} />
            </>
          )}
        </div>

        {varios && (
          <div className="flex flex-col gap-stack-sm">
            <div className="flex flex-col gap-stack-xs">
              <h2 className="text-title-sm text-content-default">{t.articulosDelPedido(lista.length)}</h2>
              <p className="text-body-sm text-content-muted">{t.articulosNota}</p>
            </div>
            <div className="flex flex-col gap-stack-md">
              {lista.map((a) => (
                <Checkbox
                  key={a.producto}
                  label={a.producto}
                  description={t.articuloDetalle(f.precio(a.precio), f.fecha(datos.fin))}
                  checked={elegidos.includes(a.producto)}
                  onCheckedChange={(v) => elegir(a.producto, v === true)}
                />
              ))}
            </div>
          </div>
        )}

        {online && (
          <List header={t.contacto} footer={t.contactoNota}>
            <ListItem leading={<Mail className="size-icon-md text-content-brand" aria-hidden="true" />} title={t.correo} subtitle={pedido.email} />
            <ListItem leading={<Phone className="size-icon-md text-content-brand" aria-hidden="true" />} title={t.telefono} subtitle={pedido.telefono} />
          </List>
        )}

        <List header={t.garantia} footer={t.garantiaNota}>
          <ListItem title={t.duracion} value={t.tresAnos} />
          <ListItem title={t.finGarantia} value={f.fecha(datos.fin)} />
        </List>

        <div className="pb-stack-lg">
          <Switch label={t.avisarme.label} description={t.avisarme.descripcion} defaultChecked />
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
            {varios ? t.guardar(elegidos.length) : t.guardarTicket}
          </Button>
        </div>
      </div>
    </>
  );
}
