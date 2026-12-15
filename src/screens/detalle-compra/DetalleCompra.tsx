// Pantalla 4: detalle de una compra con el estado de su garantía.
import { useState } from "react";
import { CalendarClock, CircleCheck, Receipt, Share, ShieldCheck, ShieldPlus } from "lucide-react";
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
} from "../../index";

export interface DetalleCompraProps {
  onBack?: () => void;
  onShare?: () => void;
  onOffer?: () => void;
  onAccessories?: () => void;
  /** Aviso arriba al llegar (por ejemplo, «Ticket guardado»). */
  aviso?: { title: string; message?: string };
  /** true: la compra ya tiene el seguro de Allianz y no se ofrece. */
  asegurado?: boolean;
  /** Dónde se abre la alerta de eliminar (en Storybook, la pantalla del iPhone). */
  container?: HTMLElement | null;
}

export function DetalleCompra({ onBack, onShare = () => {}, onOffer, onAccessories, aviso, asegurado = false, container }: DetalleCompraProps) {
  const [confirmar, setConfirmar] = useState(false);
  const [avisoVisible, setAvisoVisible] = useState(true);

  return (
    <>
      <NavigationBar
        variant="inline"
        title="PlayStation 5 Slim"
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
              <BrandLogo name="MediaMarkt" size="lg" decorative />
              <div className="flex flex-col gap-stack-xs">
                <CardTitle>PlayStation 5 Slim</CardTitle>
                <CardDescription>MediaMarkt · 449,99 €</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-inline-sm">
              <Badge tone="success" icon={<CalendarClock />}>
                En garantía · quedan 2 años y 3 meses
              </Badge>
              {asegurado && (
                <Badge tone="info" icon={<ShieldCheck />}>
                  Asegurada con Allianz
                </Badge>
              )}
            </div>
          </CardContent>
        </Card>

        <List header="Garantía" footer="Te avisaremos 30 días antes de que termine.">
          <ListItem title="Fecha de compra" value="12 mar 2025" />
          <ListItem title="Fin de la garantía" value="12 mar 2028" />
          <ListItem title="Aviso de caducidad" value="Activado" />
        </List>

        <List header="Ticket">
          <ListItem leading={<Receipt className="size-icon-md text-content-brand" aria-hidden="true" />} title="Ver ticket original" onClick={() => {}} />
          <ListItem leading={<Share className="size-icon-md text-content-brand" aria-hidden="true" />} title="Compartir ticket" onClick={onShare} />
        </List>

        {asegurado ? (
          <List header="Seguro" footer="Puedes cancelarlo cuando quieras desde la app de Allianz.">
            <ListItem leading={<BrandLogo name="Allianz" src="./logos/allianz.png" size="sm" decorative />} title="Protección total" subtitle="Daños, líquidos y robo" value="Activo" />
            <ListItem title="Número de póliza" value="ALZ-48213" />
          </List>
        ) : (
          <Card variant="outlined">
            <CardHeader>
              <div className="flex flex-col gap-stack-xs">
                <CardTitle>Protege tu PlayStation</CardTitle>
                <CardDescription>Seguro de daños y líquidos de Allianz desde 4,99 €/mes.</CardDescription>
              </div>
              <BrandLogo name="Allianz" src="./logos/allianz.png" size="md" />
            </CardHeader>
            <CardContent>
              <Button variant="secondary" fullWidth iconStart={<ShieldPlus />} onClick={onOffer}>
                Ver seguro
              </Button>
              <Button variant="ghost" fullWidth onClick={onAccessories}>
                Accesorios para tu PS5
              </Button>
            </CardContent>
          </Card>
        )}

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
