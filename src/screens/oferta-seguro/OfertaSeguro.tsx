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
  useFormato,
  useTextos,
} from "../../index";
import { textos } from "./textos";

/** Cuota al mes y total de cada duración, en euros. La hoja de pago y la confirmación usan los mismos. */
export const planesSeguro = {
  "1": { cuota: 4.99, total: 59.88 },
  "2": { cuota: 4.49, total: 107.76 },
} as const;

export type PlanSeguro = keyof typeof planesSeguro;

const iconos = [Hammer, Droplets, ShieldCheck];

export interface OfertaSeguroProps {
  /** Para qué es el seguro, con su artículo: «tu PlayStation 5», «tus AirPods Pro». Por defecto, la PlayStation 5 de la demo. */
  para?: string;
  /** Texto del botón atrás (el nombre corto de la compra). */
  backLabel?: string;
  onBack?: () => void;
  /** Se llama al pulsar «Contratar» con la duración elegida. Si se da, la pantalla no se queda cargando: sigue la hoja de pago. */
  onContract?: (plan: PlanSeguro) => void;
}

export function OfertaSeguro({ para, backLabel, onBack, onContract }: OfertaSeguroProps) {
  const t = useTextos(textos);
  const f = useFormato();
  const [plan, setPlan] = useState<PlanSeguro>("1");
  const [contratando, setContratando] = useState(false);
  const cuota = t.alMes(f.precio(planesSeguro[plan].cuota));

  return (
    <>
      <NavigationBar variant="inline" title={t.titulo} backLabel={backLabel ?? t.volver} onBack={onBack} />
      <main className="flex flex-1 flex-col gap-stack-lg overflow-auto px-screen-gutter pt-stack-md pb-safe-bottom">
        <Card>
          <CardHeader>
            <div className="flex flex-col gap-stack-xs">
              <CardTitle>{t.proteccionPara(para ?? t.para)}</CardTitle>
              <CardDescription>{t.aseguradora}</CardDescription>
            </div>
            <BrandLogo name="Allianz" src="./logos/allianz.png" size="lg" />
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-inline-sm">
              <Badge tone="info" icon={<Star />}>
                {t.opiniones(f.numero(4.6), f.numero(12400))}
              </Badge>
              <Badge tone="success">{t.sinPermanencia}</Badge>
            </div>
          </CardContent>
        </Card>

        <SegmentedControl
          label={t.duracion}
          fullWidth
          value={plan}
          onValueChange={(v) => setPlan(v as PlanSeguro)}
          items={[
            { value: "1", label: t.anos["1"] },
            { value: "2", label: t.anos["2"] },
          ]}
        />

        <div className="flex flex-col gap-stack-xs">
          <p className="text-large-title text-content-default">{cuota}</p>
          <p className="text-body-sm text-content-muted">{t.total[plan](f.precio(planesSeguro[plan].total))}</p>
        </div>

        <List header={t.queCubre}>
          {t.coberturas.map((c, i) => {
            const Icono = iconos[i];
            return <ListItem key={c.titulo} leading={<Icono className="size-icon-md text-content-brand" aria-hidden="true" />} title={c.titulo} subtitle={c.detalle} />;
          })}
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
            {t.contratar(cuota)}
          </Button>
          <p className="text-center text-footnote text-content-muted">{t.nota}</p>
        </div>
      </main>
    </>
  );
}
