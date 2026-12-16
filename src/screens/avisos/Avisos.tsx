// Pantalla 7: avisos. Bandeja de lo que Tiko te ha contado (garantías que caducan, tickets guardados,
// seguros y accesorios), agrupada por día, con filtro de no leídos y ajustes de qué avisar en una hoja.
// Con `vacia`, la primera vez: aún no hay avisos porque no hay tickets guardados.
import { useState } from "react";
import { Bell, BellRing, CheckCheck, Plus, Receipt, Settings2, ShieldCheck, User } from "lucide-react";
import {
  BottomSheet,
  BrandLogo,
  Button,
  EmptyState,
  List,
  ListItem,
  NavigationBar,
  NavigationBarButton,
  SegmentedControl,
  Switch,
  TabBar,
  useFormato,
  useTextos,
} from "../../index";
import { textos, type Aviso, type Cuando } from "./textos";
import { logos } from "./logos";

export interface AvisosProps {
  /** Se llama al abrir un aviso de una compra, con su id ("airpods", "iphone-16"…). */
  onOpen?: (id: string) => void;
  /** Se llama al abrir un aviso de seguro, con el id de la compra que cubre. */
  onOffer?: (id: string) => void;
  /** Se llama al cambiar de pestaña («tickets», «garantias», «avisos» o «perfil»). */
  onTab?: (tab: string) => void;
  /** Pantalla del iPhone, para que la hoja de ajustes se abra dentro del marco. */
  container?: HTMLElement | null;
  /** Primera vez: aún no hay ningún aviso (no hay tickets guardados). Enseña el estado vacío. */
  vacia?: boolean;
  /** Estado vacío, «Añadir ticket». */
  onAdd?: () => void;
}

const GRUPOS: Cuando[] = ["hoy", "semana", "antes"];

export function Avisos({ onOpen, onOffer, onTab, container, vacia = false, onAdd }: AvisosProps) {
  const t = useTextos(textos);
  const f = useFormato();
  const [tab, setTab] = useState("avisos");
  const [filtro, setFiltro] = useState("todos");
  const [ajustes, setAjustes] = useState(false);
  // Se guardan los ids leídos, no los avisos: así el estado sobrevive al cambio de idioma.
  const [leidos, setLeidos] = useState<string[]>(() => t.avisos.filter((a) => a.leido).map((a) => a.id));

  const todos = vacia ? [] : t.avisos;
  const sinLeer = todos.filter((a) => !leidos.includes(a.id));
  const visibles = filtro === "sinLeer" ? sinLeer : todos;

  const mensaje = (a: Aviso) =>
    a.mensaje({
      fecha: a.datos?.fecha ? f.fecha(a.datos.fecha) : "",
      mes: a.datos?.mes ? f.mesAno(a.datos.mes) : "",
      precio: a.datos?.precio !== undefined ? f.precio(a.datos.precio) : "",
    });

  const abrir = (a: Aviso) => {
    setLeidos((l) => (l.includes(a.id) ? l : [...l, a.id]));
    if (a.oferta) onOffer?.(a.abre);
    else onOpen?.(a.abre);
  };

  const grupos = GRUPOS.map((g) => ({ id: g, avisos: visibles.filter((a) => a.cuando === g) })).filter((g) => g.avisos.length > 0);

  return (
    <>
      <NavigationBar title={t.titulo} actions={<NavigationBarButton label={t.ajustes} icon={<Settings2 />} onClick={() => setAjustes(true)} />} />
      <main className="flex flex-1 flex-col overflow-auto pb-safe-bottom">
        <div className="flex flex-1 flex-col gap-stack-lg px-screen-gutter pt-stack-sm pb-screen-tab-bar-clearance">
          {vacia && (
            <div className="flex flex-1 flex-col justify-center">
              <EmptyState
                icon={<BellRing />}
                title={t.primeraVez.titulo}
                description={t.primeraVez.mensaje}
                actions={
                  <>
                    <Button size="lg" fullWidth iconStart={<Plus />} onClick={onAdd}>
                      {t.primeraVez.anadir}
                    </Button>
                    <Button size="lg" variant="ghost" fullWidth iconStart={<Settings2 />} onClick={() => setAjustes(true)}>
                      {t.primeraVez.ajustes}
                    </Button>
                  </>
                }
              />
            </div>
          )}

          {!vacia && (
            <SegmentedControl
              label={t.filtro.label}
              value={filtro}
              onValueChange={setFiltro}
              fullWidth
              items={[
                { value: "todos", label: t.filtro.todos },
                { value: "sinLeer", label: sinLeer.length ? t.filtro.sinLeerN(f.numero(sinLeer.length)) : t.filtro.sinLeer },
              ]}
            />
          )}

          {grupos.map((g, i) => (
            <List key={g.id} header={t.grupos[g.id]} footer={filtro === "todos" && i === grupos.length - 1 ? t.pie : undefined}>
              {g.avisos.map((a) => (
                <ListItem
                  key={a.id}
                  leading={<BrandLogo name={a.marca} src={logos[a.marca]} size="md" decorative />}
                  title={a.titulo}
                  meta={a.hora ?? (a.dia ? f.fecha(a.dia) : undefined)}
                  unread={!leidos.includes(a.id)}
                  subtitle={mensaje(a)}
                  subtitleLines={2}
                  chevron={false}
                  onClick={() => abrir(a)}
                />
              ))}
            </List>
          ))}

          {!vacia && grupos.length === 0 && <EmptyState tone="success" icon={<CheckCheck />} title={t.vacio.titulo} description={t.vacio.mensaje} />}
        </div>
      </main>

      <BottomSheet open={ajustes} onOpenChange={setAjustes} container={container} title={t.hoja.titulo} description={t.hoja.descripcion}>
        <div className="flex flex-col gap-stack-md">
          <Switch label={t.hoja.finGarantia.label} description={t.hoja.finGarantia.descripcion} defaultChecked />
          <Switch label={t.hoja.tickets.label} description={t.hoja.tickets.descripcion} defaultChecked />
          <Switch label={t.hoja.seguros.label} description={t.hoja.seguros.descripcion} defaultChecked />
          <Switch label={t.hoja.accesorios.label} description={t.hoja.accesorios.descripcion} />
        </div>
      </BottomSheet>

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
          { value: "avisos", label: t.tabs.avisos, icon: <Bell />, badge: sinLeer.length || undefined },
          { value: "perfil", label: t.tabs.perfil, icon: <User /> },
        ]}
      />
    </>
  );
}
