// Pantalla 10: confirmación de que el seguro está contratado.
import { CircleCheck, FileText } from "lucide-react";
import { BrandLogo, Button, List, ListItem, NavigationBar } from "../../index";

export interface SeguroContratadoProps {
  /** Duración contratada: "1" o "2" años. */
  plan?: "1" | "2";
  /** Para qué es el seguro, con su artículo: «tu PlayStation 5». */
  para?: string;
  /** Vuelve al detalle de la compra. */
  onDone?: () => void;
}

export function SeguroContratado({ plan = "1", para = "tu PlayStation 5", onDone }: SeguroContratadoProps) {
  return (
    <>
      <NavigationBar variant="inline" title="Seguro contratado" />
      <main className="flex flex-1 flex-col gap-stack-lg overflow-auto px-screen-gutter pt-stack-xl pb-safe-bottom">
        <div className="flex flex-col items-center gap-stack-sm text-center">
          <div className="flex size-control-lg items-center justify-center rounded-pill bg-feedback-success-surface">
            <CircleCheck className="size-icon-lg text-feedback-success-content" aria-hidden="true" />
          </div>
          <h2 className="text-title-lg text-content-default">Seguro activado</h2>
          <p className="text-body-sm text-content-muted">Ya tienes protección total de Allianz para {para}. Te hemos enviado la póliza por correo y también la tienes en el detalle de la compra.</p>
        </div>

        <List header="Tu póliza">
          <ListItem leading={<BrandLogo name="Allianz" src="./logos/allianz.png" size="sm" decorative />} title="Protección total" subtitle="Daños, líquidos y robo" />
          <ListItem title="Número de póliza" value="ALZ-48213" />
          <ListItem title="Duración" value={plan === "1" ? "1 año" : "2 años"} />
          <ListItem title="Cuota" value={plan === "1" ? "4,99 €/mes" : "4,49 €/mes"} />
          <ListItem title="Cubierta desde" value="Hoy" />
        </List>

        <div className="flex flex-col gap-stack-sm pb-stack-lg">
          <Button size="lg" fullWidth onClick={onDone}>
            Volver a mi compra
          </Button>
          <Button variant="ghost" fullWidth iconStart={<FileText />} onClick={() => {}}>
            Ver la póliza
          </Button>
        </div>
      </main>
    </>
  );
}
