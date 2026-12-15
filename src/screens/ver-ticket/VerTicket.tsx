// Pantalla 11: el ticket original de una compra, guardado en Tiko.
import { Download } from "lucide-react";
import { Badge, BottomSheet, BrandLogo, Button, List, ListItem } from "../../index";

export interface VerTicketProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  producto?: string;
  tienda?: string;
  fecha?: string;
  precio?: string;
  /** Número del ticket, tal y como viene impreso. */
  numero?: string;
  /** Si viene de un pedido online: número de pedido y de factura. */
  pedido?: { numeroPedido: string; numeroFactura: string };
  /** Todos los artículos del ticket o pedido, si hay más de uno. */
  articulos?: { producto: string; precio: string }[];
  /** Dónde se abre la hoja (en Storybook, la pantalla del iPhone). */
  container?: HTMLElement | null;
}

export function VerTicket({
  open,
  onOpenChange,
  producto = "PlayStation 5 Slim",
  tienda = "MediaMarkt",
  fecha = "12 mar 2025",
  precio = "449,99 €",
  numero = "0457-118",
  pedido,
  articulos,
  container,
}: VerTicketProps) {
  return (
    <BottomSheet open={open} onOpenChange={onOpenChange} container={container} title={pedido ? "Factura del pedido" : "Ticket original"} description={`${tienda} · ${fecha}`}>
      <div className="flex flex-col gap-stack-lg">
        <div className="flex items-center gap-inline-md">
          <BrandLogo name={tienda} size="lg" decorative />
          <div className="flex flex-col gap-stack-xs">
            <p className="text-title-sm text-content-default">{tienda}</p>
            <div>
              <Badge tone="success">{pedido ? "PDF guardado en Tiko" : "Guardado en Tiko"}</Badge>
            </div>
          </div>
        </div>

        <List header={pedido ? "Datos del pedido" : "Datos del ticket"} footer="Sirve como justificante de compra para reclamar la garantía.">
          {pedido ? (
            <>
              <ListItem title="Número de pedido" value={pedido.numeroPedido} />
              <ListItem title="Número de factura" value={pedido.numeroFactura} />
            </>
          ) : (
            <ListItem title="Número de ticket" value={numero} />
          )}
          <ListItem title="Fecha" value={fecha} />
          {articulos && articulos.length > 1 ? (
            articulos.map((a, i) => <ListItem key={a.producto} title={`Artículo ${i + 1}`} subtitle={a.producto} value={a.precio} />)
          ) : (
            <ListItem title="Artículo" subtitle={producto} value={precio} />
          )}
          <ListItem title="Pago" value={pedido ? "Pagado online" : "Tarjeta ···4821"} />
        </List>

        <div className="pb-stack-sm">
          <Button variant="secondary" size="lg" fullWidth iconStart={<Download />} onClick={() => {}}>
            Descargar PDF
          </Button>
        </div>
      </div>
    </BottomSheet>
  );
}
