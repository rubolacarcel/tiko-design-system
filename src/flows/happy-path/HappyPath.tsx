// Flujo navegable del happy path de Tiko: abrir la app, añadir un ticket y contratar un seguro.
// No es una pantalla nueva: encadena las pantallas de src/screens/ dentro del marco del iPhone,
// y al lado enseña en qué paso estás y qué tocar. Desde la lista también se puede abrir cualquier compra guardada. Es material de demostración, como IPhoneFrame.
import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { Button, useTextos } from "../../index";
import { IPhoneFrame } from "../../foundations/IPhoneFrame";
import { MisCompras } from "../../screens/mis-compras/MisCompras";
import { EscanearTicket } from "../../screens/escanear-ticket/EscanearTicket";
import { RevisarTicket } from "../../screens/revisar-ticket/RevisarTicket";
import { DetalleCompra } from "../../screens/detalle-compra/DetalleCompra";
import { OfertaSeguro, type PlanSeguro } from "../../screens/oferta-seguro/OfertaSeguro";
import { PagoSeguro } from "../../screens/pago-seguro/PagoSeguro";
import { VerTicket } from "../../screens/ver-ticket/VerTicket";
import { AnadirTicket } from "../../screens/anadir-ticket/AnadirTicket";
import { Garantias } from "../../screens/garantias/Garantias";
import { Avisos } from "../../screens/avisos/Avisos";
import { Perfil } from "../../screens/perfil/Perfil";
import { Bienvenida } from "../../screens/bienvenida/Bienvenida";
import { SeguroContratado } from "../../screens/seguro-contratado/SeguroContratado";
import { compras as comprasPorIdioma } from "./compras";
import { textos, type PasoHappyPath } from "./textos";

export type { PasoHappyPath };

// Compras que se pueden añadir en el recorrido (por id): la PS5 (ticket en papel) y la Smart Band (pedido online).
const PAPEL = "ps5";
const ONLINE = "smart-band-9";
const NUEVAS = [PAPEL, ONLINE, "redmi-buds-6"];
// El «hoy» de la demo (el mismo que usan Garantías y el detalle de cada compra).
const HOY = "2025-12-15";

export function HappyPath({ pasoInicial = "bienvenida" }: { pasoInicial?: PasoHappyPath }) {
  const t = useTextos(textos);
  const compras = useTextos(comprasPorIdioma);
  const pasos = t.pasos;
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
  // Pestaña desde la que se abrió una compra, para volver a ella.
  const [lista, setLista] = useState<"inicio" | "garantias" | "avisos">("inicio");
  const cambiarPestana = (tab: string) => {
    if (tab === "perfil") return ir("perfil");
    const destino = tab === "garantias" ? "garantias" : tab === "avisos" ? "avisos" : tab === "tickets" ? "inicio" : undefined;
    if (!destino) return;
    setLista(destino);
    ir(destino);
  };
  const abrirCompra = (id: string) => {
    if (!compras[id]) return;
    setCompraId(id);
    ir("ver");
  };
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
    setLista("inicio");
    setPaso(pasoInicial);
  };
  const compra = compras[compraId];
  // Compras que ya se ven en la app (las nuevas, solo cuando se han guardado), para el resumen del perfil.
  const visibles = Object.values(compras).filter((c) => !NUEVAS.includes(c.id) || guardadas.includes(c.id));
  const online = compraId === ONLINE;
  const actual = pasos.findIndex((p) => p.id === paso);
  const info = actual >= 0 ? pasos[actual] : paso === "garantias" ? t.verGarantias : paso === "avisos" ? t.verAvisos : paso === "perfil" ? t.verPerfil : paso === "bienvenida" ? t.verBienvenida : t.verCompra;
  const enDetalle = paso === "guardado" || paso === "asegurado" || paso === "ver";
  const aviso =
    paso === "guardado"
      ? t.guardado
      : paso === "asegurado"
        ? { title: t.asegurado.title, message: t.asegurado.message(compra.para) }
        : undefined;

  return (
    <div className="flex flex-wrap items-start gap-stack-xl">
      <IPhoneFrame statusBar={paso === "escanear" ? "light" : "auto"}>
        {(screen) => (
          <div key={vuelta} ref={app} className="flex min-h-none flex-1 flex-col">
            {paso === "bienvenida" && <Bienvenida container={screen} onDone={() => ir("inicio")} />}
            {paso === "inicio" && (
              <>
                <MisCompras
                  ocultar={NUEVAS.filter((n) => !guardadas.includes(n))}
                  onAdd={() => setAnadir(true)}
                  onTab={cambiarPestana}
                  onOpen={(id) => {
                    setLista("inicio");
                    abrirCompra(id);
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
            {paso === "garantias" && (
              <Garantias
                ocultar={NUEVAS.filter((n) => !guardadas.includes(n))}
                aseguradas={aseguradas}
                onTab={cambiarPestana}
                onOpen={abrirCompra}
                onOffer={(id) => {
                  if (!compras[id]) return;
                  setCompraId(id);
                  setOrigen("garantias");
                  ir("oferta");
                }}
              />
            )}
            {paso === "avisos" && (
              <Avisos
                container={screen}
                onTab={cambiarPestana}
                onOpen={abrirCompra}
                onOffer={(id) => {
                  if (!compras[id]) return;
                  setCompraId(id);
                  setOrigen("avisos");
                  ir("oferta");
                }}
              />
            )}
            {paso === "perfil" && (
              <Perfil
                container={screen}
                onTab={cambiarPestana}
                onOpen={(id) => id === "bienvenida" && ir("bienvenida")}
                resumen={{
                  tickets: visibles.length,
                  garantias: visibles.filter((c) => c.finGarantia > HOY).length,
                  seguros: aseguradas.length,
                }}
              />
            )}
            {paso === "escanear" && <EscanearTicket onClose={() => ir("inicio")} onScanned={() => ir("revisar", 1000)} />}
            {paso === "revisar" && (
              <RevisarTicket
                origen={online ? "online" : "papel"}
                container={screen}
                onBack={() => ir(online ? "inicio" : "escanear")}
                onSave={(productos) => {
                  // La pantalla devuelve los nombres de los artículos elegidos; el flujo guarda sus ids.
                  const ids = productos.map((p) => Object.values(compras).find((c) => c.producto === p)?.id).filter((id): id is string => Boolean(id));
                  setGuardadas((g) => [...g, ...ids]);
                  if (ids[0]) setCompraId(ids[0]);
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
                  backLabel={paso !== "ver" ? undefined : lista === "garantias" ? t.volverGarantias : lista === "avisos" ? t.volverAvisos : undefined}
                  onBack={() => ir(paso === "ver" ? lista : "inicio")}
                  onTicket={() => setTicket(true)}
                  onOpenCompra={(id) => {
                    if (!compras[id]) return;
                    setCompraId(id);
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
                  backLabel={origen === "garantias" || origen === "avisos" ? t.volverGarantias : compra.corto}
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

      <aside aria-label={t.pasosDelRecorrido} className="flex max-w-mobile flex-col gap-stack-md pt-stack-xl">
        <div className="flex flex-col gap-stack-xs">
          <p className="text-footnote text-content-muted">{actual >= 0 ? t.pasoNdeM(actual + 1, pasos.length) : paso === "bienvenida" ? t.antesDelRecorrido : t.fueraDelRecorrido}</p>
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
            {t.empezarDeNuevo}
          </Button>
        </div>
      </aside>
    </div>
  );
}
