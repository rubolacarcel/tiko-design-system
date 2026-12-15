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
  type BadgeTone,
} from "../../index";

type Filtro = "todos" | "garantia" | "caducados";

const compras: { producto: string; tienda: string; fecha: string; estado: string; tone: BadgeTone; enGarantia: boolean }[] = [
  { producto: "PlayStation 5 Slim", tienda: "MediaMarkt", fecha: "12 mar 2025", estado: "Garantía hasta mar 2028", tone: "success", enGarantia: true },
  { producto: "AirPods Pro", tienda: "Apple Store", fecha: "3 ene 2024", estado: "Caduca en 19 días", tone: "warning", enGarantia: true },
  { producto: "Xiaomi Smart Band 9", tienda: "Xiaomi Store", fecha: "5 dic 2025", estado: "Garantía hasta dic 2028", tone: "success", enGarantia: true },
  { producto: "Xiaomi Redmi Buds 6", tienda: "Xiaomi Store", fecha: "5 dic 2025", estado: "Garantía hasta dic 2028", tone: "success", enGarantia: true },
  { producto: "iPhone 16", tienda: "Amazon", fecha: "20 sep 2025", estado: "Garantía hasta sep 2028", tone: "success", enGarantia: true },
  { producto: "Aspiradora Dyson V15", tienda: "Fnac", fecha: "2 feb 2024", estado: "Garantía hasta feb 2027", tone: "success", enGarantia: true },
  { producto: "Freidora de aire", tienda: "El Corte Inglés", fecha: "8 jun 2021", estado: "Sin garantía", tone: "neutral", enGarantia: false },
];

export interface MisComprasProps {
  /** Se llama al abrir una compra. */
  onOpen?: (producto: string) => void;
  /** Se llama al pulsar «Añadir ticket». */
  onAdd?: () => void;
  /** Compras que todavía no se enseñan (las que se añaden en el flujo del happy path). */
  ocultar?: string[];
}

export function MisCompras({ onOpen, onAdd, ocultar = [] }: MisComprasProps) {
  const [filtro, setFiltro] = useState<Filtro>("todos");
  const [busqueda, setBusqueda] = useState("");
  const [tab, setTab] = useState("tickets");

  const visibles = compras
    .filter((c) => !ocultar.includes(c.producto))
    .filter((c) => (filtro === "todos" ? true : filtro === "garantia" ? c.enGarantia : !c.enGarantia))
    .filter((c) => `${c.producto} ${c.tienda}`.toLowerCase().includes(busqueda.toLowerCase()));

  return (
    <>
      <NavigationBar title="Mis compras" actions={<NavigationBarButton label="Añadir ticket" icon={<Plus />} onClick={onAdd} />} />
      <main className="flex flex-1 flex-col overflow-auto">
        <div className="flex flex-col gap-stack-md px-screen-gutter pt-stack-sm pb-screen-tab-bar-clearance">
          <SearchField label="Buscar compras" placeholder="Producto o tienda" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} onClear={() => setBusqueda("")} />
          <SegmentedControl
            label="Filtrar compras"
            fullWidth
            value={filtro}
            onValueChange={(v) => setFiltro(v as Filtro)}
            items={[
              { value: "todos", label: "Todas" },
              { value: "garantia", label: "En garantía" },
              { value: "caducados", label: "Caducadas" },
            ]}
          />
          {visibles.length === 0 && <p className="py-stack-lg text-center text-body text-content-muted">No hay compras que coincidan.</p>}
          {visibles.map((c) => (
            <Card key={c.producto} interactive asChild>
              <a
                href={`#${c.producto.toLowerCase().replaceAll(" ", "-")}`}
                onClick={(e) => {
                  if (onOpen) {
                    e.preventDefault();
                    onOpen(c.producto);
                  }
                }}
              >
                <CardHeader>
                  <div className="flex items-center gap-inline-md">
                    <BrandLogo name={c.tienda} size="md" decorative />
                    <div className="flex flex-col gap-stack-xs">
                      <CardTitle>{c.producto}</CardTitle>
                      <CardDescription>
                        {c.tienda} · {c.fecha}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <div>
                  <Badge tone={c.tone}>{c.estado}</Badge>
                </div>
              </a>
            </Card>
          ))}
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
