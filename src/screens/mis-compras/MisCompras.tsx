// Pantalla 3: mis compras, con buscador y filtro por estado de la garantía.
import { useState } from "react";
import { Bell, Plus, Receipt, ShieldCheck, User } from "lucide-react";
import {
  Badge,
  BrandLogo,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  NavigationBar,
  NavigationBarButton,
  SearchField,
  SegmentedControl,
  TabBar,
  useFormato,
  useTextos,
} from "../../index";
import { textos } from "./textos";
import { logos } from "./logos";

type Filtro = "todos" | "garantia" | "caducados";

export interface MisComprasProps {
  /** Se llama al abrir una compra, con su id ("ps5", "airpods"…). */
  onOpen?: (id: string) => void;
  /** Se llama al pulsar «Añadir ticket». */
  onAdd?: () => void;
  /** Ids de las compras que todavía no se enseñan (las que se añaden en el flujo del happy path). */
  ocultar?: string[];
  /** Se llama al cambiar de pestaña («tickets», «garantias», «avisos» o «perfil»). */
  onTab?: (tab: string) => void;
}

export function MisCompras({ onOpen, onAdd, ocultar = [], onTab }: MisComprasProps) {
  const t = useTextos(textos);
  const f = useFormato();
  const [filtro, setFiltro] = useState<Filtro>("todos");
  const [busqueda, setBusqueda] = useState("");
  const [tab, setTab] = useState("tickets");

  const visibles = t.compras
    .filter((c) => !ocultar.includes(c.id))
    .filter((c) => (filtro === "todos" ? true : filtro === "garantia" ? c.enGarantia : !c.enGarantia))
    .filter((c) => `${c.producto} ${c.tienda}`.toLowerCase().includes(busqueda.toLowerCase()));

  return (
    <>
      <NavigationBar title={t.titulo} actions={<NavigationBarButton label={t.anadir} icon={<Plus />} onClick={onAdd} />} />
      <main className="flex flex-1 flex-col overflow-auto pb-safe-bottom">
        <div className="flex flex-col gap-stack-md px-screen-gutter pt-stack-sm pb-screen-tab-bar-clearance">
          <SearchField label={t.buscar.label} placeholder={t.buscar.placeholder} value={busqueda} onChange={(e) => setBusqueda(e.target.value)} onClear={() => setBusqueda("")} />
          <SegmentedControl
            label={t.filtrar}
            fullWidth
            value={filtro}
            onValueChange={(v) => setFiltro(v as Filtro)}
            items={[
              { value: "todos", label: t.filtros.todos },
              { value: "garantia", label: t.filtros.garantia },
              { value: "caducados", label: t.filtros.caducados },
            ]}
          />
          {visibles.length === 0 && <p className="py-stack-lg text-center text-body text-content-muted">{t.vacio}</p>}
          {visibles.map((c) => (
            <Card key={c.id} interactive asChild>
              <a
                href={`#${c.id}`}
                onClick={(e) => {
                  if (onOpen) {
                    e.preventDefault();
                    onOpen(c.id);
                  }
                }}
              >
                <CardHeader>
                  <div className="flex items-center gap-inline-md">
                    <BrandLogo name={c.tienda} src={logos[c.tienda]} size="md" decorative />
                    <div className="flex flex-col gap-stack-xs">
                      <CardTitle>{c.producto}</CardTitle>
                      <CardDescription>
                        {c.tienda} · {f.fecha(c.fecha)}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <div>
                  <Badge tone={c.tone}>{!c.enGarantia ? t.sinGarantia : c.diasRestantes ? t.caducaEn(c.diasRestantes) : t.hasta(f.mesAno(c.fin))}</Badge>
                </div>
              </a>
            </Card>
          ))}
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
