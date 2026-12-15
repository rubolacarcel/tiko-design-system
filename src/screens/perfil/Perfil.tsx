// Pantalla 14: perfil. La cuenta de la persona (avatar, nombre y resumen de lo que guarda) y sus ajustes,
// agrupados como en Ajustes de iOS: tickets, seguros y pagos, preferencias y ayuda.
import { useState } from "react";
import {
  Bell,
  CircleHelp,
  Cloud,
  CreditCard,
  Download,
  Globe,
  Lock,
  Mail,
  Moon,
  Receipt,
  ScanFace,
  ShieldCheck,
  Sparkles,
  Star,
  User,
} from "lucide-react";
import {
  ActionSheet,
  Alert,
  Avatar,
  Button,
  Card,
  List,
  ListItem,
  NavigationBar,
  TabBar,
  useFormato,
  useTextos,
} from "../../index";
import { textos, type Apariencia } from "./textos";

export interface PerfilResumen {
  /** Tickets guardados. */
  tickets: number;
  /** Compras que siguen en garantía. */
  garantias: number;
  /** Seguros contratados. */
  seguros: number;
}

export interface PerfilProps {
  /** Lo que guarda la persona. Por defecto, las compras de la demo antes de añadir ninguna. */
  resumen?: PerfilResumen;
  /** Se llama al cambiar de pestaña («tickets», «garantias», «avisos» o «perfil»). */
  onTab?: (tab: string) => void;
  /** Se llama al abrir un ajuste, con su id («avisos», «seguros», «correo»…). */
  onOpen?: (id: string) => void;
  /** Avisos sin leer, para el contador de la pestaña. */
  sinLeer?: number;
  /** Pantalla del iPhone, para que las hojas y la alerta se abran dentro del marco. */
  container?: HTMLElement | null;
}

const RESUMEN: PerfilResumen = { tickets: 8, garantias: 7, seguros: 0 };

export function Perfil({ resumen = RESUMEN, onTab, onOpen, sinLeer = 2, container }: PerfilProps) {
  const t = useTextos(textos);
  const f = useFormato();
  const [tab, setTab] = useState("perfil");
  const [apariencia, setApariencia] = useState<Apariencia>("auto");
  const [hojaApariencia, setHojaApariencia] = useState(false);
  const [salir, setSalir] = useState(false);

  const abrir = (id: string) => () => onOpen?.(id);

  return (
    <>
      <NavigationBar title={t.titulo} />
      <main className="flex flex-1 flex-col overflow-auto pb-safe-bottom">
        <div className="flex flex-col gap-stack-lg px-screen-gutter pt-stack-sm pb-screen-tab-bar-clearance">
          <Card>
            <div className="flex flex-col items-center gap-stack-md text-center">
              <Avatar name={t.persona.nombre} size="xl" decorative />
              <div className="flex w-full min-w-none flex-col gap-stack-xs">
                <h2 className="truncate text-title-lg text-content-default">{t.persona.nombre}</h2>
                <p className="truncate text-body-sm text-content-muted">{t.persona.correo}</p>
                <p className="truncate text-footnote text-content-muted">{t.persona.desde(f.mesAno("2024-01-03"))}</p>
              </div>
              <Button variant="gray" size="sm" onClick={abrir("editar")}>
                {t.editar}
              </Button>
              <dl aria-label={t.resumen.label} className="grid w-full grid-cols-3 gap-inline-sm">
                {[
                  { n: resumen.tickets, label: t.resumen.tickets },
                  { n: resumen.garantias, label: t.resumen.garantias },
                  { n: resumen.seguros, label: t.resumen.seguros },
                ].map((s) => (
                  <div key={s.label} className="flex min-w-none flex-col-reverse justify-end gap-stack-xs rounded-control bg-surface-subtle p-inset-sm">
                    <dt className="truncate text-footnote text-content-muted">{s.label}</dt>
                    <dd className="text-title-md text-content-default">{f.numero(s.n)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Card>

          <List header={t.tickets.titulo} footer={t.tickets.pie}>
            <ListItem icon={<Mail />} iconTone="sky" title={t.tickets.correo} value={t.tickets.correoValor} onClick={abrir("correo")} />
            <ListItem icon={<Cloud />} iconTone="blue" title={t.tickets.nube} value={t.tickets.nubeValor} onClick={abrir("icloud")} />
            <ListItem icon={<Download />} iconTone="gray" title={t.tickets.exportar} onClick={abrir("exportar")} />
          </List>

          <List header={t.seguros.titulo}>
            <ListItem
              icon={<ShieldCheck />}
              iconTone="green"
              title={t.seguros.misSeguros}
              value={resumen.seguros ? f.numero(resumen.seguros) : t.seguros.ninguno}
              onClick={abrir("seguros")}
            />
            <ListItem icon={<CreditCard />} iconTone="orange" title={t.seguros.pago} value={t.seguros.pagoValor} onClick={abrir("pago")} />
          </List>

          <List header={t.preferencias.titulo}>
            <ListItem icon={<Bell />} iconTone="red" title={t.preferencias.avisos} onClick={() => onTab?.("avisos")} />
            <ListItem icon={<Globe />} iconTone="blue" title={t.preferencias.idioma} value={t.preferencias.idiomaValor} onClick={abrir("idioma")} />
            <ListItem
              icon={<Moon />}
              iconTone="violet"
              title={t.preferencias.apariencia}
              value={t.aparienciaValores[apariencia]}
              onClick={() => setHojaApariencia(true)}
            />
            <ListItem icon={<ScanFace />} iconTone="green" title={t.preferencias.faceId} value={t.preferencias.faceIdValor} onClick={abrir("face-id")} />
          </List>

          <List header={t.ayuda.titulo}>
            <ListItem icon={<Sparkles />} iconTone="violet" title={t.ayuda.comoFunciona} onClick={abrir("bienvenida")} />
            <ListItem icon={<CircleHelp />} iconTone="blue" title={t.ayuda.centro} onClick={abrir("ayuda")} />
            <ListItem icon={<Lock />} iconTone="gray" title={t.ayuda.privacidad} onClick={abrir("privacidad")} />
            <ListItem icon={<Star />} iconTone="orange" title={t.ayuda.valorar} onClick={abrir("valorar")} />
          </List>

          <div className="flex flex-col gap-stack-sm">
            <List>
              <ListItem title={t.cerrarSesion} destructive onClick={() => setSalir(true)} />
            </List>
            <p className="text-center text-footnote text-content-muted">{t.version}</p>
          </div>
        </div>
      </main>

      <ActionSheet
        open={hojaApariencia}
        onOpenChange={setHojaApariencia}
        container={container}
        title={t.aparienciaHoja.titulo}
        message={t.aparienciaHoja.mensaje}
        actions={(["auto", "clara", "oscura"] as const).map((a) => ({ label: t.aparienciaValores[a], onSelect: () => setApariencia(a) }))}
      />

      <Alert
        open={salir}
        onOpenChange={setSalir}
        container={container}
        title={t.alerta.titulo}
        message={t.alerta.mensaje}
        actions={[
          { label: t.alerta.cancelar, style: "cancel" },
          { label: t.alerta.confirmar, style: "destructive" },
        ]}
      />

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
          { value: "avisos", label: t.tabs.avisos, icon: <Bell />, badge: sinLeer || undefined },
          { value: "perfil", label: t.tabs.perfil, icon: <User /> },
        ]}
      />
    </>
  );
}
