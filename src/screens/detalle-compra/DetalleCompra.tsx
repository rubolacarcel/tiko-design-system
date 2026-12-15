// Pantalla 4: detalle de una compra con el estado de su garantía.
import { useState } from "react";
import { CalendarClock, CircleCheck, FileText, Mail, Package, Phone, Receipt, Share, ShieldCheck, ShieldPlus } from "lucide-react";
import {
  Alert,
  Badge,
  Banner,
  BrandLogo,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  List,
  ListItem,
  NavigationBar,
  NavigationBarButton,
  useFormato,
  useTextos,
  type BadgeTone,
} from "../../index";
import { textos } from "./textos";
import { logos } from "./logos";

/** Datos de una compra para su detalle. Los textos llegan ya en el idioma de la pantalla; fechas y precio, sin formatear. */
export interface Compra {
  /** Identificador estable (no cambia con el idioma). */
  id: string;
  producto: string;
  /** Nombre corto para la barra de navegación de las pantallas siguientes («PS5»). */
  corto: string;
  tienda: string;
  /** Precio en euros. */
  precio: number;
  /** Fecha de compra, en ISO (AAAA-MM-DD). */
  fechaCompra: string;
  /** Fin de la garantía, en ISO (AAAA-MM-DD). */
  finGarantia: string;
  /** Estado de la garantía, en la insignia de la tarjeta. */
  estado: string;
  tono: BadgeTone;
  /** Si el aviso de caducidad está activado. */
  avisoActivado: boolean;
  /** Seguro que se ofrece. Sin él no aparece la tarjeta de oferta (por ejemplo, si ya no tiene garantía). */
  oferta?: { titulo: string; descripcion: string };
  /** Texto del enlace a accesorios. */
  accesorios?: string;
  /** Si el ticket viene de un pedido online (captura o PDF): sus datos y el contacto de la tienda para reclamar. */
  pedido?: {
    numeroPedido: string;
    numeroFactura: string;
    vendedor: string;
    email: string;
    telefono: string;
    /** Otros artículos del mismo pedido. Cada uno tiene su propia ficha y su propia garantía. */
    otrosArticulos?: { id: string; producto: string }[];
  };
}

/** Compras de ejemplo (PS5 con ticket en papel; Smart Band y Redmi Buds del mismo pedido online) en el idioma actual. */
export function useComprasDeEjemplo() {
  return useTextos(textos).ejemplos;
}

export interface DetalleCompraProps {
  /** La compra que se enseña. Por defecto, la PlayStation 5 de la demo. */
  compra?: Compra;
  onBack?: () => void;
  /** Texto del botón atrás. Por defecto, «Compras». */
  backLabel?: string;
  onShare?: () => void;
  /** Se llama al pulsar «Ver ticket original». */
  onTicket?: () => void;
  /** Abre otra compra (por ejemplo, otro artículo del mismo pedido). */
  onOpenCompra?: (id: string) => void;
  onOffer?: () => void;
  onAccessories?: () => void;
  /** Aviso arriba al llegar (por ejemplo, «Ticket guardado»). */
  aviso?: { title: string; message?: string };
  /** true: la compra ya tiene el seguro de Allianz y no se ofrece. */
  asegurado?: boolean;
  /** Dónde se abre la alerta de eliminar (en Storybook, la pantalla del iPhone). */
  container?: HTMLElement | null;
}

export function DetalleCompra({ compra: dada, onBack, backLabel, onShare = () => {}, onTicket = () => {}, onOpenCompra = () => {}, onOffer, onAccessories, aviso, asegurado = false, container }: DetalleCompraProps) {
  const t = useTextos(textos);
  const f = useFormato();
  const compra = dada ?? t.ejemplos.ps5;
  const [confirmar, setConfirmar] = useState(false);
  const [avisoVisible, setAvisoVisible] = useState(true);

  return (
    <>
      <NavigationBar
        variant="inline"
        title={compra.producto}
        backLabel={backLabel ?? t.volver}
        onBack={onBack}
        actions={<NavigationBarButton label={t.compartir} icon={<Share />} onClick={onShare} />}
      />
      <main className="flex flex-1 flex-col gap-stack-lg overflow-auto px-screen-gutter pt-stack-md pb-safe-bottom">
        {aviso && avisoVisible && (
          <Banner
            title={aviso.title}
            message={aviso.message}
            leading={<CircleCheck className="size-icon-md text-content-success" aria-hidden="true" />}
            onDismiss={() => setAvisoVisible(false)}
          />
        )}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-inline-md">
              <BrandLogo name={compra.tienda} src={logos[compra.tienda]} size="lg" decorative />
              <div className="flex flex-col gap-stack-xs">
                <CardTitle>{compra.producto}</CardTitle>
                <CardDescription>
                  {compra.tienda} · {f.precio(compra.precio)}
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-inline-sm">
              <Badge tone={compra.tono} icon={<CalendarClock />}>
                {compra.estado}
              </Badge>
              {compra.pedido && (
                <Badge tone="neutral" icon={<FileText />}>
                  {t.pedidoOnline}
                </Badge>
              )}
              {asegurado && (
                <Badge tone="info" icon={<ShieldCheck />}>
                  {t.aseguradoCon}
                </Badge>
              )}
            </div>
          </CardContent>
        </Card>

        <List header={t.garantia} footer={compra.avisoActivado ? t.teAvisaremos : undefined}>
          <ListItem title={t.fechaCompra} value={f.fecha(compra.fechaCompra)} />
          <ListItem title={t.finGarantia} value={f.fecha(compra.finGarantia)} />
          <ListItem title={t.avisoCaducidad} value={compra.avisoActivado ? t.activado : t.desactivado} />
        </List>

        {compra.pedido && (
          <>
            <List header={t.pedidoOnline}>
              <ListItem title={t.numeroPedido} value={compra.pedido.numeroPedido} />
              <ListItem title={t.numeroFactura} value={compra.pedido.numeroFactura} />
              <ListItem title={t.vendidoPor} value={compra.pedido.vendedor} />
              <ListItem title={t.pago} value={t.pagado} />
            </List>
            {compra.pedido.otrosArticulos && compra.pedido.otrosArticulos.length > 0 && (
              <List header={t.mismoPedido} footer={t.mismoPedidoNota}>
                {compra.pedido.otrosArticulos.map((otro) => (
                  <ListItem key={otro.id} leading={<Package className="size-icon-md text-content-brand" aria-hidden="true" />} title={otro.producto} onClick={() => onOpenCompra(otro.id)} />
                ))}
              </List>
            )}
            <List header={t.reclamar} footer={t.reclamarNota}>
              <ListItem
                leading={<Mail className="size-icon-md text-content-brand" aria-hidden="true" />}
                title={t.escribir}
                subtitle={compra.pedido.email}
                href={`mailto:${compra.pedido.email}?subject=${encodeURIComponent(t.asunto(compra.pedido.numeroPedido))}&body=${encodeURIComponent(t.cuerpo(compra.producto, compra.pedido.numeroPedido, compra.pedido.numeroFactura, f.fecha(compra.fechaCompra), f.fecha(compra.finGarantia)))}`}
              />
              <ListItem
                leading={<Phone className="size-icon-md text-content-brand" aria-hidden="true" />}
                title={t.llamar}
                subtitle={compra.pedido.telefono}
                href={`tel:${compra.pedido.telefono.replaceAll(" ", "")}`}
              />
            </List>
          </>
        )}

        <List header={t.ticket}>
          <ListItem leading={<Receipt className="size-icon-md text-content-brand" aria-hidden="true" />} title={compra.pedido ? t.verFactura : t.verTicket} onClick={onTicket} />
          <ListItem leading={<Share className="size-icon-md text-content-brand" aria-hidden="true" />} title={t.compartir} onClick={onShare} />
        </List>

        {asegurado ? (
          <List header={t.seguro} footer={t.seguroNota}>
            <ListItem leading={<BrandLogo name="Allianz" src="./logos/allianz.png" size="sm" decorative />} title={t.proteccionTotal} subtitle={t.coberturas} value={t.activo} />
            <ListItem title={t.numeroPoliza} value={t.poliza} />
          </List>
        ) : compra.oferta ? (
          <Card variant="outlined">
            <CardHeader>
              <div className="flex flex-col gap-stack-xs">
                <CardTitle>{compra.oferta.titulo}</CardTitle>
                <CardDescription>{compra.oferta.descripcion}</CardDescription>
              </div>
              <BrandLogo name="Allianz" src="./logos/allianz.png" size="md" />
            </CardHeader>
            <CardContent>
              <Button variant="secondary" fullWidth iconStart={<ShieldPlus />} onClick={onOffer}>
                {t.verSeguro}
              </Button>
              {compra.accesorios && (
                <Button variant="ghost" fullWidth onClick={onAccessories}>
                  {compra.accesorios}
                </Button>
              )}
            </CardContent>
          </Card>
        ) : null}

        <div className="pb-stack-lg">
          <List>
            <ListItem title={t.eliminar} destructive onClick={() => setConfirmar(true)} />
          </List>
        </div>
      </main>
      <Alert
        open={confirmar}
        onOpenChange={setConfirmar}
        container={container}
        title={t.eliminarTitulo}
        message={t.eliminarMensaje}
        actions={[
          { label: t.cancelar, style: "cancel" },
          { label: t.eliminarBoton, style: "destructive" },
        ]}
      />
    </>
  );
}
