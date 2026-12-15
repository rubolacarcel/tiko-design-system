// Pantalla 10: confirmación de que el seguro está contratado.
import { CircleCheck, FileText } from "lucide-react";
import { BrandLogo, Button, List, ListItem, NavigationBar, useFormato, useTextos } from "../../index";
import { textos } from "./textos";

/** Cuota al mes de cada duración, en euros (la misma que la oferta). */
const cuotas = { "1": 4.99, "2": 4.49 } as const;

export interface SeguroContratadoProps {
  /** Duración contratada: "1" o "2" años. */
  plan?: "1" | "2";
  /** Para qué es el seguro, con su artículo: «tu PlayStation 5». Por defecto, la PlayStation 5 de la demo. */
  para?: string;
  /** Vuelve al detalle de la compra. */
  onDone?: () => void;
}

export function SeguroContratado({ plan = "1", para, onDone }: SeguroContratadoProps) {
  const t = useTextos(textos);
  const f = useFormato();
  return (
    <>
      <NavigationBar variant="inline" title={t.titulo} />
      <main className="flex flex-1 flex-col gap-stack-lg overflow-auto px-screen-gutter pt-stack-xl pb-safe-bottom">
        <div className="flex flex-col items-center gap-stack-sm text-center">
          <div className="flex size-control-lg items-center justify-center rounded-pill bg-feedback-success-surface">
            <CircleCheck className="size-icon-lg text-feedback-success-content" aria-hidden="true" />
          </div>
          <h2 className="text-title-lg text-content-default">{t.activado}</h2>
          <p className="text-body-sm text-content-muted">{t.explicacion(para ?? t.para)}</p>
        </div>

        <List header={t.tuPoliza}>
          <ListItem leading={<BrandLogo name="Allianz" src="./logos/allianz.png" size="sm" decorative />} title={t.proteccion.titulo} subtitle={t.proteccion.subtitulo} />
          <ListItem title={t.numeroPoliza} value={t.poliza} />
          <ListItem title={t.duracion} value={t.anos[plan]} />
          <ListItem title={t.cuota} value={t.alMes(f.precio(cuotas[plan]))} />
          <ListItem title={t.cubiertaDesde} value={t.hoy} />
        </List>

        <div className="flex flex-col gap-stack-sm pb-stack-lg">
          <Button size="lg" fullWidth onClick={onDone}>
            {t.volver}
          </Button>
          <Button variant="ghost" fullWidth iconStart={<FileText />} onClick={() => {}}>
            {t.verPoliza}
          </Button>
        </div>
      </main>
    </>
  );
}
