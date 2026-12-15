// Pantalla 7: avisos de garantía y ajustes de notificaciones.
import { useState } from "react";
import { Bell, Receipt, ShieldCheck, User } from "lucide-react";
import { Badge, Banner, BrandLogo, List, ListItem, NavigationBar, Switch, TabBar } from "../../index";

export function Avisos({ onOpen }: { onOpen?: (producto: string) => void }) {
  const [tab, setTab] = useState("avisos");
  const [banner, setBanner] = useState(true);

  return (
    <>
      <NavigationBar title="Avisos" />
      <main className="flex flex-1 flex-col overflow-auto">
        <div className="flex flex-col gap-stack-lg px-screen-gutter pt-stack-sm pb-screen-tab-bar-clearance">
          {banner && (
            <Banner
              title="Tu garantía caduca en 19 días"
              message="AirPods Pro · Apple Store"
              leading={<BrandLogo name="Apple Store" size="sm" decorative />}
              action={{ label: "Ver", onClick: () => onOpen?.("AirPods Pro") }}
              onDismiss={() => setBanner(false)}
            />
          )}

          <List header="Próximos a caducar">
            <ListItem
              leading={<BrandLogo name="Apple Store" size="sm" decorative />}
              title="AirPods Pro"
              subtitle="Garantía hasta el 3 ene 2027"
              trailing={<Badge tone="warning">19 días</Badge>}
              onClick={() => onOpen?.("AirPods Pro")}
            />
            <ListItem
              leading={<BrandLogo name="Fnac" size="sm" decorative />}
              title="Aspiradora Dyson V15"
              subtitle="Garantía hasta el 2 feb 2027"
              trailing={<Badge tone="warning">49 días</Badge>}
              onClick={() => onOpen?.("Aspiradora Dyson V15")}
            />
          </List>

          <List header="Caducados">
            <ListItem
              leading={<BrandLogo name="El Corte Inglés" size="sm" decorative />}
              title="Freidora de aire"
              subtitle="Garantía terminada el 8 jun 2024"
              trailing={<Badge tone="neutral">Caducada</Badge>}
              onClick={() => onOpen?.("Freidora de aire")}
            />
          </List>

          <div className="flex flex-col gap-stack-md">
            <h2 className="text-title-sm text-content-default">Qué quieres que te avisemos</h2>
            <Switch label="Fin de garantía" description="30 días y 7 días antes." defaultChecked />
            <Switch label="Ofertas de seguros" description="Solo para compras en garantía." defaultChecked />
            <Switch label="Accesorios recomendados" description="Como mucho, uno al mes." />
          </div>
        </div>
      </main>
      <TabBar
        label="Secciones de Tiko"
        value={tab}
        onValueChange={setTab}
        items={[
          { value: "tickets", label: "Compras", icon: <Receipt /> },
          { value: "garantias", label: "Garantías", icon: <ShieldCheck /> },
          { value: "avisos", label: "Avisos", icon: <Bell />, badge: 2 },
          { value: "perfil", label: "Perfil", icon: <User /> },
        ]}
      />
    </>
  );
}
