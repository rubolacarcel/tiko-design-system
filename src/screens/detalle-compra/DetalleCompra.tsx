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
  type BadgeTone,
} from "../../index";

/** Datos de una compra para su detalle. */
export interface Compra {
  producto: string;
  /** Nombre corto para la barra de navegación de las pantallas siguientes («PS5»). */
  corto: string;
  tienda: string;
  precio: string;
  fechaCompra: string;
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
    otrosArticulos?: string[];
  };
}

export const ps5: Compra = {
  producto: "PlayStation 5 Slim",
  corto: "PS5",
  tienda: "MediaMarkt",
  precio: "449,99 €",
  fechaCompra: "12 mar 2025",
  finGarantia: "12 mar 2028",
  estado: "En garantía · quedan 2 años y 3 meses",
  tono: "success",
  avisoActivado: true,
  oferta: { titulo: "Protege tu PlayStation", descripcion: "Seguro de daños y líquidos de Allianz desde 4,49 €/mes." },
  accesorios: "Accesorios para tu PS5",
};

/** Datos del pedido online de ejemplo: dos artículos en el mismo pedido. Inventados. */
const pedidoXiaomi = {
  numeroPedido: "ES-2512-0417731",
  numeroFactura: "FES2C000000048213",
  vendedor: "Xiaomi Store España",
  email: "soporte@xiaomistore.example",
  telefono: "900 000 000",
};

/** Compra de ejemplo que viene de un pedido online (captura o PDF) con dos artículos. */
export const smartBand: Compra = {
  producto: "Xiaomi Smart Band 9",
  corto: "Band 9",
  tienda: "Xiaomi Store",
  precio: "59,99 €",
  fechaCompra: "5 dic 2025",
  finGarantia: "5 dic 2028",
  estado: "En garantía · quedan 3 años",
  tono: "success",
  avisoActivado: true,
  oferta: { titulo: "Protege tu pulsera", descripcion: "Pantalla rota, líquidos y robo con Allianz desde 4,49 €/mes." },
  accesorios: "Correas para tu Smart Band",
  pedido: { ...pedidoXiaomi, otrosArticulos: ["Xiaomi Redmi Buds 6"] },
};

/** El otro artículo del mismo pedido: su propia ficha, con su propia garantía. */
export const redmiBuds: Compra = {
  producto: "Xiaomi Redmi Buds 6",
  corto: "Buds 6",
  tienda: "Xiaomi Store",
  precio: "39,99 €",
  fechaCompra: "5 dic 2025",
  finGarantia: "5 dic 2028",
  estado: "En garantía · quedan 3 años",
  tono: "success",
  avisoActivado: true,
  oferta: { titulo: "Protege tus auriculares", descripcion: "Pérdida, robo y daños con Allianz desde 4,49 €/mes." },
  pedido: { ...pedidoXiaomi, otrosArticulos: ["Xiaomi Smart Band 9"] },
};

export interface DetalleCompraProps {
  /** La compra que se enseña. Por defecto, la PlayStation 5 de la demo. */
  compra?: Compra;
  onBack?: () => void;
  onShare?: () => void;
  /** Se llama al pulsar «Ver ticket original». */
  onTicket?: () => void;
  /** Abre otra compra (por ejemplo, otro artículo del mismo pedido). */
  onOpenCompra?: (producto: string) => void;
  onOffer?: () => void;
  onAccessories?: () => void;
  /** Aviso arriba al llegar (por ejemplo, «Ticket guardado»). */
  aviso?: { title: string; message?: string };
  /** true: la compra ya tiene el seguro de Allianz y no se ofrece. */
  asegurado?: boolean;
  /** Dónde se abre la alerta de eliminar (en Storybook, la pantalla del iPhone). */
  container?: HTMLElement | null;
}

export function DetalleCompra({ compra = ps5, onBack, onShare = () => {}, onTicket = () => {}, onOpenCompra = () => {}, onOffer, onAccessories, aviso, asegurado = false, container }: DetalleCompraProps) {
  const [confirmar, setConfirmar] = useState(false);
  const [avisoVisible, setAvisoVisible] = useState(true);

  return (
    <>
      <NavigationBar
        variant="inline"
        title={compra.producto}
        backLabel="Compras"
        onBack={onBack}
        actions={<NavigationBarButton label="Compartir ticket" icon={<Share />} onClick={onShare} />}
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
              <BrandLogo name={compra.tienda} size="lg" decorative />
              <div className="flex flex-col gap-stack-xs">
                <CardTitle>{compra.producto}</CardTitle>
                <CardDescription>
                  {compra.tienda} · {compra.precio}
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
                  Pedido online
                </Badge>
              )}
              {asegurado && (
                <Badge tone="info" icon={<ShieldCheck />}>
                  Asegurado con Allianz
                </Badge>
              )}
            </div>
          </CardContent>
        </Card>

        <List header="Garantía" footer={compra.avisoActivado ? "Te avisaremos 30 días antes de que termine." : undefined}>
          <ListItem title="Fecha de compra" value={compra.fechaCompra} />
          <ListItem title="Fin de la garantía" value={compra.finGarantia} />
          <ListItem title="Aviso de caducidad" value={compra.avisoActivado ? "Activado" : "Desactivado"} />
        </List>

        {compra.pedido && (
          <>
            <List header="Pedido online">
              <ListItem title="Número de pedido" value={compra.pedido.numeroPedido} />
              <ListItem title="Número de factura" value={compra.pedido.numeroFactura} />
              <ListItem title="Vendido por" value={compra.pedido.vendedor} />
              <ListItem title="Pago" value="Pagado" />
            </List>
            {compra.pedido.otrosArticulos && compra.pedido.otrosArticulos.length > 0 && (
              <List header="En el mismo pedido" footer="Cada artículo tiene su propia ficha y su propia garantía.">
                {compra.pedido.otrosArticulos.map((otro) => (
                  <ListItem key={otro} leading={<Package className="size-icon-md text-content-brand" aria-hidden="true" />} title={otro} onClick={() => onOpenCompra(otro)} />
                ))}
              </List>
            )}
            <List header="Reclamar a la tienda" footer="El correo ya lleva el número de pedido y el de factura.">
              <ListItem
                leading={<Mail className="size-icon-md text-content-brand" aria-hidden="true" />}
                title="Escribir a la tienda"
                subtitle={compra.pedido.email}
                href={`mailto:${compra.pedido.email}?subject=${encodeURIComponent(`Reclamación del pedido ${compra.pedido.numeroPedido}`)}&body=${encodeURIComponent(`Hola:\n\nTengo un problema con ${compra.producto} (pedido ${compra.pedido.numeroPedido}, factura ${compra.pedido.numeroFactura}), comprado el ${compra.fechaCompra} y en garantía hasta el ${compra.finGarantia}.\n\n`)}`}
              />
              <ListItem
                leading={<Phone className="size-icon-md text-content-brand" aria-hidden="true" />}
                title="Llamar"
                subtitle={compra.pedido.telefono}
                href={`tel:${compra.pedido.telefono.replaceAll(" ", "")}`}
              />
            </List>
          </>
        )}

        <List header="Ticket">
          <ListItem leading={<Receipt className="size-icon-md text-content-brand" aria-hidden="true" />} title={compra.pedido ? "Ver factura del pedido" : "Ver ticket original"} onClick={onTicket} />
          <ListItem leading={<Share className="size-icon-md text-content-brand" aria-hidden="true" />} title="Compartir ticket" onClick={onShare} />
        </List>

        {asegurado ? (
          <List header="Seguro" footer="Puedes cancelarlo cuando quieras desde la app de Allianz.">
            <ListItem leading={<BrandLogo name="Allianz" src="./logos/allianz.png" size="sm" decorative />} title="Protección total" subtitle="Daños, líquidos y robo" value="Activo" />
            <ListItem title="Número de póliza" value="ALZ-48213" />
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
                Ver seguro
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
            <ListItem title="Eliminar compra" destructive onClick={() => setConfirmar(true)} />
          </List>
        </div>
      </main>
      <Alert
        open={confirmar}
        onOpenChange={setConfirmar}
        container={container}
        title="¿Eliminar esta compra?"
        message="Perderás el ticket y los avisos de garantía."
        actions={[
          { label: "Cancelar", style: "cancel" },
          { label: "Eliminar", style: "destructive" },
        ]}
      />
    </>
  );
}
