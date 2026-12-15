// Pantalla 13: garantías. Resumen de lo que cubren, las que caducan pronto, las que siguen en vigor y las caducadas.
import { useState } from "react";
import { Bell, Receipt, ShieldCheck, User } from "lucide-react";
import {
  Badge,
  Banner,
  BrandLogo,
  Card,
  List,
  ListItem,
  NavigationBar,
  TabBar,
  useFormato,
  useTextos,
} from "../../index";
import { textos, type Garantia } from "./textos";
import { logos } from "./logos";

export interface GarantiasProps {
  /** Se llama al abrir una compra, con su id ("ps5", "airpods"…). */
  onOpen?: (id: string) => void;
  /** Se llama al pulsar «Ver seguro» en el aviso, con el id de la compra. */
  onOffer?: (id: string) => void;
  /** Se llama al cambiar de pestaña («tickets», «garantias», «avisos» o «perfil»). */
  onTab?: (tab: string) => void;
  /** Ids de las compras que todavía no se enseñan (las que se añaden en el flujo). */
  ocultar?: string[];
  /** Ids de las compras que ya tienen seguro. */
  aseguradas?: string[];
}

export function Garantias({ onOpen, onOffer, onTab, ocultar = [], aseguradas = [] }: GarantiasProps) {
  const t = useTextos(textos);
  const f = useFormato();
  const [tab, setTab] = useState("garantias");
  const [banner, setBanner] = useState(true);

  const todas = t.garantias.filter((g) => !ocultar.includes(g.id));
  const pronto = todas.filter((g) => g.estado === "pronto");
  const activas = todas.filter((g) => g.estado === "activa");
  const caducadas = todas.filter((g) => g.estado === "caducada");
  const valor = [...pronto, ...activas].reduce((suma, g) => suma + g.precio, 0);
  // El aviso de venta cruzada es para la primera que caduca y aún no tiene seguro.
  const urgente = pronto.find((g) => !aseguradas.includes(g.id));

  const logo = (g: Garantia) => <BrandLogo name={g.tienda} src={logos[g.tienda]} size="md" decorative />;
  const hasta = (g: Garantia) => `${t.hasta(f.fecha(g.fin))}${aseguradas.includes(g.id) ? ` · ${t.conSeguro}` : ""}`;

  return (
    <>
      <NavigationBar title={t.titulo} />
      <main className="flex flex-1 flex-col overflow-auto">
        <div className="flex flex-col gap-stack-lg px-screen-gutter pt-stack-sm pb-screen-tab-bar-clearance">
          <Card>
            <div className="flex flex-col gap-stack-md">
              <div className="flex flex-col gap-stack-xs">
                <p className="text-footnote text-content-muted">{t.resumen.titulo}</p>
                <p className="text-display text-content-default">{f.precio(valor)}</p>
                <p className="text-body-sm text-content-muted">{t.resumen.descripcion(pronto.length + activas.length)}</p>
              </div>
              <dl className="grid grid-cols-3 gap-inline-sm">
                {[
                  { n: activas.length, label: t.resumen.activas, color: "text-content-success" },
                  { n: pronto.length, label: t.resumen.pronto, color: "text-content-warning" },
                  { n: caducadas.length, label: t.resumen.caducadas, color: "text-content-default" },
                ].map((s) => (
                  <div key={s.label} className="flex flex-col-reverse justify-end gap-stack-xs rounded-control bg-surface-subtle p-inset-sm">
                    <dt className="text-footnote text-content-muted">{s.label}</dt>
                    <dd className={`text-title-md ${s.color}`}>{f.numero(s.n)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Card>

          {banner && urgente && urgente.dias && (
            <Banner
              title={t.banner.titulo(urgente.producto, urgente.dias)}
              message={t.banner.mensaje(f.precio(4.49))}
              leading={<BrandLogo name="Allianz" src="./logos/allianz.png" size="md" decorative />}
              action={{ label: t.banner.accion, onClick: () => onOffer?.(urgente.id) }}
              onDismiss={() => setBanner(false)}
            />
          )}

          {pronto.length > 0 && (
            <List header={t.secciones.pronto} footer={t.secciones.prontoPie}>
              {pronto.map((g) => (
                <ListItem
                  key={g.id}
                  leading={logo(g)}
                  title={g.producto}
                  subtitle={hasta(g)}
                  trailing={<Badge tone="warning">{t.dias(g.dias ?? 0)}</Badge>}
                  onClick={() => onOpen?.(g.id)}
                />
              ))}
            </List>
          )}

          {activas.length > 0 && (
            <List header={t.secciones.activas}>
              {activas.map((g) => (
                <ListItem key={g.id} leading={logo(g)} title={g.producto} subtitle={hasta(g)} trailing={<Badge tone="success">{t.meses(g.meses ?? 0)}</Badge>} onClick={() => onOpen?.(g.id)} />
              ))}
            </List>
          )}

          {caducadas.length > 0 && (
            <List header={t.secciones.caducadas} footer={t.secciones.caducadasPie}>
              {caducadas.map((g) => (
                <ListItem
                  key={g.id}
                  leading={logo(g)}
                  title={g.producto}
                  subtitle={t.terminada(f.fecha(g.fin))}
                  trailing={<Badge tone="neutral">{t.caducada}</Badge>}
                  onClick={() => onOpen?.(g.id)}
                />
              ))}
            </List>
          )}
        </div>
      </main>
      <TabBar
        label={t.pestanas}
        value={tab}
        onValueChange={(v) => {
          setTab(v);
          onTab?.(v);
        }}
        items={[
          { value: "tickets", label: t.tabs.compras, icon: <Receipt /> },
          { value: "garantias", label: t.tabs.garantias, icon: <ShieldCheck /> },
          { value: "avisos", label: t.tabs.avisos, icon: <Bell />, badge: 2 },
          { value: "perfil", label: t.tabs.perfil, icon: <User /> },
        ]}
      />
    </>
  );
}
