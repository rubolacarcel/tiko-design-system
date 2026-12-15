// Flujo navegable del happy path de Tiko: abrir la app, añadir un ticket y contratar un seguro.
// No es una pantalla nueva: encadena las pantallas de src/screens/ dentro del marco del iPhone,
// y al lado enseña en qué paso estás y qué tocar. Es material de demostración, como IPhoneFrame.
import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { Button } from "../../index";
import { IPhoneFrame } from "../../foundations/IPhoneFrame";
import { MisCompras } from "../../screens/mis-compras/MisCompras";
import { EscanearTicket } from "../../screens/escanear-ticket/EscanearTicket";
import { RevisarTicket } from "../../screens/revisar-ticket/RevisarTicket";
import { DetalleCompra } from "../../screens/detalle-compra/DetalleCompra";
import { OfertaSeguro, type PlanSeguro } from "../../screens/oferta-seguro/OfertaSeguro";
import { PagoSeguro } from "../../screens/pago-seguro/PagoSeguro";
import { SeguroContratado } from "../../screens/seguro-contratado/SeguroContratado";

export type PasoHappyPath = "inicio" | "escanear" | "revisar" | "guardado" | "oferta" | "pago" | "contratado" | "asegurado";

const pasos: { id: PasoHappyPath; nombre: string; toca: string }[] = [
  { id: "inicio", nombre: "Abres Tiko", toca: "Pulsa + (arriba a la derecha) para añadir un ticket." },
  { id: "escanear", nombre: "Escaneas el ticket", toca: "Pulsa el disparador blanco de abajo." },
  { id: "revisar", nombre: "Revisas los datos detectados", toca: "Pulsa «Guardar ticket», abajo del todo." },
  { id: "guardado", nombre: "Ves la compra con su garantía", toca: "Baja hasta «Protege tu PlayStation» y pulsa «Ver seguro»." },
  { id: "oferta", nombre: "Eliges el seguro", toca: "Elige 1 o 2 años y pulsa «Contratar»." },
  { id: "pago", nombre: "Confirmas y pagas", toca: "Marca «Acepto las condiciones» y pulsa «Pagar»." },
  { id: "contratado", nombre: "Seguro contratado", toca: "Pulsa «Volver a mi compra»." },
  { id: "asegurado", nombre: "Tu compra, ya asegurada", toca: "Fin del recorrido. Pulsa «Compras» para volver al inicio." },
];

export function HappyPath({ pasoInicial = "inicio" }: { pasoInicial?: PasoHappyPath }) {
  const [paso, setPaso] = useState<PasoHappyPath>(pasoInicial);
  const app = useRef<HTMLDivElement>(null);
  // Cada pantalla empieza arriba del todo, como al navegar en el móvil.
  useEffect(() => {
    app.current?.parentElement?.scrollTo({ top: 0 });
    app.current?.querySelectorAll("main").forEach((m) => m.scrollTo({ top: 0 }));
  }, [paso]);
  const [plan, setPlan] = useState<PlanSeguro>("1");
  // Cambia la key para que cada pantalla empiece limpia al volver a ella.
  const [vuelta, setVuelta] = useState(0);
  const ir = (siguiente: PasoHappyPath, espera = 0) => (espera ? setTimeout(() => setPaso(siguiente), espera) : setPaso(siguiente));
  const reiniciar = () => {
    setVuelta((v) => v + 1);
    setPlan("1");
    setPaso("inicio");
  };
  const actual = pasos.findIndex((p) => p.id === paso);
  const asegurada = paso === "asegurado";

  return (
    <div className="flex flex-wrap items-start gap-stack-xl">
      <IPhoneFrame statusBar={paso === "escanear" ? "light" : "auto"}>
        {(screen) => (
          <div key={vuelta} ref={app} className="flex min-h-none flex-1 flex-col">
            {paso === "inicio" && <MisCompras conNuevaCompra={false} onAdd={() => ir("escanear")} />}
            {paso === "escanear" && <EscanearTicket onClose={() => ir("inicio")} onScanned={() => ir("revisar", 1000)} />}
            {paso === "revisar" && <RevisarTicket onBack={() => ir("escanear")} onSave={() => ir("guardado", 800)} />}
            {(paso === "guardado" || paso === "asegurado") && (
              <DetalleCompra
                key={paso}
                container={screen}
                asegurado={asegurada}
                aviso={asegurada ? { title: "Seguro activado", message: "Tu PS5 está protegida con Allianz." } : { title: "Ticket guardado", message: "Te avisaremos antes de que caduque la garantía." }}
                onBack={() => (asegurada ? reiniciar() : ir("inicio"))}
                onOffer={() => ir("oferta")}
              />
            )}
            {(paso === "oferta" || paso === "pago") && (
              <>
                <OfertaSeguro
                  onBack={() => ir("guardado")}
                  onContract={(p) => {
                    setPlan(p);
                    ir("pago");
                  }}
                />
                <PagoSeguro open={paso === "pago"} onOpenChange={(open) => !open && ir("oferta")} plan={plan} container={screen} onPaid={() => ir("contratado")} />
              </>
            )}
            {paso === "contratado" && <SeguroContratado plan={plan} onDone={() => ir("asegurado")} />}
          </div>
        )}
      </IPhoneFrame>

      <aside aria-label="Pasos del recorrido" className="flex max-w-mobile flex-col gap-stack-md pt-stack-xl">
        <div className="flex flex-col gap-stack-xs">
          <p className="text-footnote text-content-muted">
            Paso {actual + 1} de {pasos.length}
          </p>
          <h2 className="text-title-lg text-content-default">{pasos[actual].nombre}</h2>
          <p className="text-body text-content-brand">{pasos[actual].toca}</p>
        </div>
        <ol className="flex flex-col gap-stack-xs">
          {pasos.map((p, i) => (
            <li key={p.id} aria-current={i === actual ? "step" : undefined} className={i === actual ? "text-title-sm text-content-brand" : "text-body-sm text-content-muted"}>
              {i < actual ? "✓" : `${i + 1}.`} {p.nombre}
            </li>
          ))}
        </ol>
        <div>
          <Button variant="secondary" iconStart={<RotateCcw />} onClick={reiniciar}>
            Empezar de nuevo
          </Button>
        </div>
      </aside>
    </div>
  );
}
