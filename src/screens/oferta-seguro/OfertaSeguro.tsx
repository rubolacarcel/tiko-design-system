// Pantalla 5: oferta de seguro para la compra (venta cruzada con Allianz).
import { useState } from "react";
import { Droplets, Hammer, ShieldCheck, Star } from "lucide-react";
import {
  Badge,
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
  SegmentedControl,
} from "../../index";

const planes = {
  "1": { precio: "4,99 €/mes", total: "59,88 € el primer año" },
  "2": { precio: "4,49 €/mes", total: "107,76 € en dos años" },
} as const;

export type PlanSeguro = keyof typeof planes;
type Plan = PlanSeguro;

/** Precio y total de cada duración, para la hoja de pago. */
export const planesSeguro = planes;

export interface OfertaSeguroProps {
  /** Para qué es el seguro, con su artículo: «tu PlayStation 5», «tus AirPods Pro». */
  para?: string;
  /** Texto del botón atrás (el nombre corto de la compra). */
  backLabel?: string;
  onBack?: () => void;
  /** Se llama al pulsar «Contratar» con la duración elegida. Si se da, la pantalla no se queda cargando: sigue la hoja de pago. */
  onContract?: (plan: PlanSeguro) => void;
}

export function OfertaSeguro({ para = "tu PlayStation 5", backLabel = "PS5", onBack, onContract }: OfertaSeguroProps) {
  const [plan, setPlan] = useState<Plan>("1");
  const [contratando, setContratando] = useState(false);

  return (
    <>
      <NavigationBar variant="inline" title="Seguro" backLabel={backLabel} onBack={onBack} />
      <main className="flex flex-1 flex-col gap-stack-lg overflow-auto px-screen-gutter pt-stack-md pb-safe-bottom">
        <Card>
          <CardHeader>
            <div className="flex flex-col gap-stack-xs">
              <CardTitle>Protección total para {para}</CardTitle>
              <CardDescription>Allianz · Daños, líquidos y robo</CardDescription>
            </div>
            <BrandLogo name="Allianz" src="./logos/allianz.png" size="lg" />
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-inline-sm">
              <Badge tone="info" icon={<Star />}>
                4,6 · 12.400 opiniones
              </Badge>
              <Badge tone="success">Sin permanencia</Badge>
            </div>
          </CardContent>
        </Card>

        <SegmentedControl
          label="Duración del seguro"
          fullWidth
          value={plan}
          onValueChange={(v) => setPlan(v as Plan)}
          items={[
            { value: "1", label: "1 año" },
            { value: "2", label: "2 años" },
          ]}
        />

        <div className="flex flex-col gap-stack-xs">
          <p className="text-large-title text-content-default">{planes[plan].precio}</p>
          <p className="text-body-sm text-content-muted">{planes[plan].total}</p>
        </div>

        <List header="Qué cubre">
          <ListItem leading={<Hammer className="size-icon-md text-content-brand" aria-hidden="true" />} title="Golpes y caídas" subtitle="Reparación o sustitución" />
          <ListItem leading={<Droplets className="size-icon-md text-content-brand" aria-hidden="true" />} title="Líquidos" subtitle="Derrames accidentales" />
          <ListItem leading={<ShieldCheck className="size-icon-md text-content-brand" aria-hidden="true" />} title="Robo" subtitle="Con denuncia en 48 horas" />
        </List>

        <div className="flex flex-col gap-stack-sm pb-stack-lg">
          <Button
            size="lg"
            fullWidth
            loading={contratando}
            onClick={() => {
              if (onContract) onContract(plan);
              else setContratando(true);
            }}
          >
            Contratar por {planes[plan].precio}
          </Button>
          <p className="text-center text-footnote text-content-muted">Contratas con Allianz. Puedes cancelarlo cuando quieras.</p>
        </div>
      </main>
    </>
  );
}
