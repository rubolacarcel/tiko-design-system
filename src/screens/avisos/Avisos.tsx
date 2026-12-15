// Pantalla 7: avisos de garantía y ajustes de notificaciones.
import { useState } from "react";
import { Bell, Receipt, ShieldCheck, User } from "lucide-react";
import { Badge, Banner, BrandLogo, List, ListItem, NavigationBar, Switch, TabBar, useFormato, useTextos } from "../../index";
import { textos } from "./textos";
import { logos } from "./logos";

/** onOpen recibe el id de la compra: "airpods", "dyson" o "freidora". onTab, la pestaña elegida («tickets», «garantias»…). */
export function Avisos({ onOpen, onTab }: { onOpen?: (id: string) => void; onTab?: (tab: string) => void }) {
  const t = useTextos(textos);
  const f = useFormato();
  const [tab, setTab] = useState("avisos");
  const [banner, setBanner] = useState(true);

  return (
    <>
      <NavigationBar title={t.titulo} />
      <main className="flex flex-1 flex-col overflow-auto">
        <div className="flex flex-col gap-stack-lg px-screen-gutter pt-stack-sm pb-screen-tab-bar-clearance">
          {banner && (
            <Banner
              title={t.banner.titulo}
              message={t.banner.mensaje}
              leading={<BrandLogo name="Apple Store" src={logos["Apple Store"]} size="sm" decorative />}
              action={{ label: t.banner.accion, onClick: () => onOpen?.("airpods") }}
              onDismiss={() => setBanner(false)}
            />
          )}

          <List header={t.proximos}>
            <ListItem
              leading={<BrandLogo name="Apple Store" src={logos["Apple Store"]} size="sm" decorative />}
              title={t.productos.airpods}
              subtitle={t.hasta(f.fecha("2026-01-03"))}
              trailing={<Badge tone="warning">{t.dias(19)}</Badge>}
              onClick={() => onOpen?.("airpods")}
            />
            <ListItem
              leading={<BrandLogo name="Fnac" src={logos["Fnac"]} size="sm" decorative />}
              title={t.productos.dyson}
              subtitle={t.hasta(f.fecha("2027-02-02"))}
              trailing={<Badge tone="warning">{t.dias(49)}</Badge>}
              onClick={() => onOpen?.("dyson")}
            />
          </List>

          <List header={t.caducados}>
            <ListItem
              leading={<BrandLogo name="El Corte Inglés" src={logos["El Corte Inglés"]} size="sm" decorative />}
              title={t.productos.freidora}
              subtitle={t.terminada(f.fecha("2023-06-08"))}
              trailing={<Badge tone="neutral">{t.caducada}</Badge>}
              onClick={() => onOpen?.("freidora")}
            />
          </List>

          <div className="flex flex-col gap-stack-md">
            <h2 className="text-title-sm text-content-default">{t.queAvisar}</h2>
            <Switch label={t.finGarantia.label} description={t.finGarantia.descripcion} defaultChecked />
            <Switch label={t.seguros.label} description={t.seguros.descripcion} defaultChecked />
            <Switch label={t.accesorios.label} description={t.accesorios.descripcion} />
          </div>
        </div>
      </main>
      <TabBar
        label={t.secciones}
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
