// Flujo navegable del happy path de Tiko: abrir la app, añadir un ticket y contratar un seguro.
// No es una pantalla nueva: encadena las pantallas de src/screens/ dentro del marco del iPhone,
// y al lado enseña en qué paso estás y qué tocar. Desde la lista también se puede abrir cualquier compra guardada. Es material de demostración, como IPhoneFrame.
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
import { VerTicket } from "../../screens/ver-ticket/VerTicket";
import { AnadirTicket } from "../../screens/anadir-ticket/AnadirTicket";
import { SeguroContratado } from "../../screens/seguro-contratado/SeguroContratado";
import { compras } from "./compras";

export type PasoHappyPath = "inicio" | "escanear" | "revisar" | "guardado" | "oferta" | "pago" | "contratado" | "asegurado" | "ver";

// Compras que se pueden añadir en el recorrido: la PS5 (ticket en papel) y la Smart Band (pedido online).
const PAPEL = "PlayStation 5 Slim";
const ONLINE = "Xiaomi Smart Band 9";
const NUEVAS = [PAPEL, ONLINE, "Xiaomi Redmi Buds 6"];

const pasos: { id: PasoHappyPath; nombre: string; toca: string }[] = [
  { id: "inicio", nombre: "Abres Tiko", toca: "Pulsa + (arriba a la derecha) y elige ticket en papel o pedido online. También puedes tocar una compra para ver qué hay dentro." },
  { id: "escanear", nombre: "Escaneas el ticket (si es de papel)", toca: "Pulsa el disparador blanco de abajo." },
  { id: "revisar", nombre: "Revisas los datos detectados", toca: "Pulsa «Guardar», abajo del todo. Si el pedido trae varios artículos, elige cuáles guardar: cada uno tendrá su ficha." },
  { id: "guardado", nombre: "Ves la compra con su garantía", toca: "Baja hasta la tarjeta de Allianz y pulsa «Ver seguro». Si es un pedido online, verás también sus datos y «Reclamar a la tienda»." },
  { id: "oferta", nombre: "Eliges el seguro", toca: "Elige 1 o 2 años y pulsa «Contratar»." },
  { id: "pago", nombre: "Confirmas y pagas", toca: "Marca «Acepto las condiciones» y pulsa «Pagar»." },
  { id: "contratado", nombre: "Seguro contratado", toca: "Pulsa «Volver a mi compra»." },
  { id: "asegurado", nombre: "Tu compra, ya asegurada", toca: "Fin del recorrido. Pulsa «Compras»: la compra ya está en tu lista y puedes abrirla cuando quieras. Pulsa + otra vez para probar el otro tipo de ticket." },
];

const verCompra = {
  nombre: "Ves una compra que ya tenías",
  toca: "Mira su garantía, pulsa «Ver ticket original» o «Ver seguro». Pulsa «Compras» para volver a la lista.",
};

export function HappyPath({ pasoInicial = "inicio" }: { pasoInicial?: PasoHappyPath }) {
  const [paso, setPaso] = useState<PasoHappyPath>(pasoInicial);
  // Compra que se está viendo, si la nueva ya se ha guardado y qué compras tienen seguro.
  const [compraId, setCompraId] = useState(PAPEL);
  const [guardadas, setGuardadas] = useState<string[]>([]);
  const [anadir, setAnadir] = useState(false);
  const [aseguradas, setAseguradas] = useState<string[]>([]);
  const [ticket, setTicket] = useState(false);
  // Desde qué detalle se llegó a la oferta, para volver a él.
  const [origen, setOrigen] = useState<PasoHappyPath>("guardado");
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
    setCompraId(PAPEL);
    setGuardadas([]);
    setAnadir(false);
    setAseguradas([]);
    setTicket(false);
    setPaso("inicio");
  };
  const compra = compras[compraId];
  const online = compraId === ONLINE;
  const actual = pasos.findIndex((p) => p.id === paso);
  const info = actual >= 0 ? pasos[actual] : verCompra;
  const enDetalle = paso === "guardado" || paso === "asegurado" || paso === "ver";
  const aviso =
    paso === "guardado"
      ? { title: "Ticket guardado", message: "Te avisaremos antes de que caduque la garantía." }
      : paso === "asegurado"
        ? { title: "Seguro activado", message: `Protección total de Allianz para ${compra.para}.` }
        : undefined;

  return (
    <div className="flex flex-wrap items-start gap-stack-xl">
      <IPhoneFrame statusBar={paso === "escanear" ? "light" : "auto"}>
        {(screen) => (
          <div key={vuelta} ref={app} className="flex min-h-none flex-1 flex-col">
            {paso === "inicio" && (
              <>
                <MisCompras
                  ocultar={NUEVAS.filter((n) => !guardadas.includes(n))}
                  onAdd={() => setAnadir(true)}
                  onOpen={(producto) => {
                    if (!compras[producto]) return;
                    setCompraId(producto);
                    ir("ver");
                  }}
                />
                <AnadirTicket
                  open={anadir}
                  onOpenChange={setAnadir}
                  container={screen}
                  onScan={() => {
                    setCompraId(PAPEL);
                    ir("escanear");
                  }}
                  onImport={() => {
                    setCompraId(ONLINE);
                    ir("revisar", 600);
                  }}
                />
              </>
            )}
            {paso === "escanear" && <EscanearTicket onClose={() => ir("inicio")} onScanned={() => ir("revisar", 1000)} />}
            {paso === "revisar" && (
              <RevisarTicket
                origen={online ? "online" : "papel"}
                container={screen}
                onBack={() => ir(online ? "inicio" : "escanear")}
                onSave={(productos) => {
                  setGuardadas((g) => [...g, ...productos]);
                  if (productos[0]) setCompraId(productos[0]);
                  ir("guardado", 800);
                }}
              />
            )}
            {enDetalle && (
              <>
                <DetalleCompra
                  key={`${paso}-${compraId}`}
                  compra={compra}
                  container={screen}
                  asegurado={aseguradas.includes(compraId)}
                  aviso={aviso}
                  onBack={() => ir("inicio")}
                  onTicket={() => setTicket(true)}
                  onOpenCompra={(producto) => {
                    if (!compras[producto]) return;
                    setCompraId(producto);
                    ir("ver");
                  }}
                  onOffer={() => {
                    setOrigen(paso === "ver" ? "ver" : "guardado");
                    ir("oferta");
                  }}
                />
                <VerTicket
                  open={ticket}
                  onOpenChange={setTicket}
                  container={screen}
                  producto={compra.producto}
                  tienda={compra.tienda}
                  fecha={compra.fechaCompra}
                  precio={compra.precio}
                  numero={compra.numeroTicket}
                  pedido={compra.pedido}
                  articulos={
                    compra.pedido
                      ? Object.values(compras)
                          .filter((c) => c.pedido?.numeroPedido === compra.pedido?.numeroPedido)
                          .map((c) => ({ producto: c.producto, precio: c.precio }))
                      : undefined
                  }
                />
              </>
            )}
            {(paso === "oferta" || paso === "pago") && (
              <>
                <OfertaSeguro
                  para={compra.para}
                  backLabel={compra.corto}
                  onBack={() => ir(origen)}
                  onContract={(p) => {
                    setPlan(p);
                    ir("pago");
                  }}
                />
                <PagoSeguro
                  open={paso === "pago"}
                  onOpenChange={(open) => !open && ir("oferta")}
                  plan={plan}
                  para={compra.para}
                  container={screen}
                  onPaid={() => ir("contratado")}
                />
              </>
            )}
            {paso === "contratado" && (
              <SeguroContratado
                plan={plan}
                para={compra.para}
                onDone={() => {
                  setAseguradas((a) => [...a, compraId]);
                  ir("asegurado");
                }}
              />
            )}
          </div>
        )}
      </IPhoneFrame>

      <aside aria-label="Pasos del recorrido" className="flex max-w-mobile flex-col gap-stack-md pt-stack-xl">
        <div className="flex flex-col gap-stack-xs">
          <p className="text-footnote text-content-muted">{actual >= 0 ? `Paso ${actual + 1} de ${pasos.length}` : "Fuera del recorrido principal"}</p>
          <h2 className="text-title-lg text-content-default">{info.nombre}</h2>
          <p className="text-body text-content-brand">{info.toca}</p>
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
