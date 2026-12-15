// Pantalla 11: el ticket original de una compra, guardado en Tiko.
import { Download } from "lucide-react";
import { Badge, BottomSheet, BrandLogo, Button, List, ListItem, useFormato, useTextos } from "../../index";
import { textos } from "./textos";
import { logos } from "./logos";

export interface VerTicketProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Por defecto, el ticket de la PlayStation 5 de la demo. */
  producto?: string;
  tienda?: string;
  /** Fecha de compra, en ISO (AAAA-MM-DD). */
  fecha?: string;
  /** Precio en euros. */
  precio?: number;
  /** Número del ticket, tal y como viene impreso. */
  numero?: string;
  /** Si viene de un pedido online: número de pedido y de factura. */
  pedido?: { numeroPedido: string; numeroFactura: string };
  /** Todos los artículos del ticket o pedido, si hay más de uno (precio en euros). */
  articulos?: { producto: string; precio: number }[];
  /** Dónde se abre la hoja (en Storybook, la pantalla del iPhone). */
  container?: HTMLElement | null;
}

export function VerTicket({ open, onOpenChange, producto, tienda, fecha, precio, numero, pedido, articulos, container }: VerTicketProps) {
  const t = useTextos(textos);
  const f = useFormato();
  const ticket = { producto: producto ?? t.ejemplo.producto, tienda: tienda ?? t.ejemplo.tienda, fecha: f.fecha(fecha ?? t.ejemplo.fecha), precio: precio ?? t.ejemplo.precio, numero: numero ?? t.ejemplo.numero };

  return (
    <BottomSheet open={open} onOpenChange={onOpenChange} container={container} title={pedido ? t.factura : t.ticket} description={`${ticket.tienda} · ${ticket.fecha}`}>
      <div className="flex flex-col gap-stack-lg">
        <div className="flex items-center gap-inline-md">
          <BrandLogo name={ticket.tienda} src={logos[ticket.tienda]} size="lg" decorative />
          <div className="flex flex-col gap-stack-xs">
            <p className="text-title-sm text-content-default">{ticket.tienda}</p>
            <div>
              <Badge tone="success">{pedido ? t.pdfGuardado : t.guardado}</Badge>
            </div>
          </div>
        </div>

        <List header={pedido ? t.datosPedido : t.datosTicket} footer={t.justificante}>
          {pedido ? (
            <>
              <ListItem title={t.numeroPedido} value={pedido.numeroPedido} />
              <ListItem title={t.numeroFactura} value={pedido.numeroFactura} />
            </>
          ) : (
            <ListItem title={t.numeroTicket} value={ticket.numero} />
          )}
          <ListItem title={t.fecha} value={ticket.fecha} />
          {articulos && articulos.length > 1 ? (
            articulos.map((a, i) => <ListItem key={a.producto} title={t.articuloN(i + 1)} subtitle={a.producto} value={f.precio(a.precio)} />)
          ) : (
            <ListItem title={t.articulo} subtitle={ticket.producto} value={f.precio(ticket.precio)} />
          )}
          <ListItem title={t.pago} value={pedido ? t.pagadoOnline : t.tarjeta} />
        </List>

        <div className="pb-stack-sm">
          <Button variant="secondary" size="lg" fullWidth iconStart={<Download />} onClick={() => {}}>
            {t.descargar}
          </Button>
        </div>
      </div>
    </BottomSheet>
  );
}
