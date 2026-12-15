// Pantalla 6: accesorios recomendados para la compra (venta cruzada con tiendas reales).
import { useState } from "react";
import { ExternalLink } from "lucide-react";
import {
  Badge,
  BrandLogo,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  NavigationBar,
  SegmentedControl,
} from "../../index";

type Categoria = "mandos" | "audio" | "almacenamiento";

const accesorios: { categoria: Categoria; nombre: string; marca: string; tienda: string; precio: string; destacado?: string }[] = [
  { categoria: "mandos", nombre: "Mando DualSense", marca: "Sony", tienda: "Amazon", precio: "64,99 €", destacado: "El más vendido" },
  { categoria: "mandos", nombre: "Estación de carga DualSense", marca: "Sony", tienda: "MediaMarkt", precio: "29,99 €" },
  { categoria: "audio", nombre: "Auriculares Pulse 3D", marca: "Sony", tienda: "Fnac", precio: "99,99 €" },
  { categoria: "audio", nombre: "Arctis Nova 7P", marca: "SteelSeries", tienda: "Amazon", precio: "179,99 €" },
  { categoria: "almacenamiento", nombre: "SSD 990 PRO 2 TB", marca: "Samsung", tienda: "PcComponentes", precio: "169,99 €", destacado: "Compatible con PS5" },
];

export function Accesorios({ onBack }: { onBack?: () => void }) {
  const [categoria, setCategoria] = useState<Categoria>("mandos");

  return (
    <>
      <NavigationBar variant="inline" title="Accesorios" backLabel="PS5" onBack={onBack} />
      <main className="flex flex-1 flex-col gap-stack-md overflow-auto px-screen-gutter pt-stack-md pb-safe-bottom">
        <p className="text-body-sm text-content-muted">Elegidos para tu PlayStation 5 Slim.</p>
        <SegmentedControl
          label="Tipo de accesorio"
          fullWidth
          value={categoria}
          onValueChange={(v) => setCategoria(v as Categoria)}
          items={[
            { value: "mandos", label: "Mandos" },
            { value: "audio", label: "Audio" },
            { value: "almacenamiento", label: "Memoria" },
          ]}
        />
        <div className="flex flex-col gap-stack-md pb-stack-lg">
          {accesorios
            .filter((a) => a.categoria === categoria)
            .map((a) => (
              <Card key={a.nombre}>
                <CardHeader>
                  <div className="flex items-center gap-inline-md">
                    <BrandLogo name={a.marca} size="md" />
                    <div className="flex flex-col gap-stack-xs">
                      <CardTitle>{a.nombre}</CardTitle>
                      <CardDescription>
                        {a.precio} · {a.tienda}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {a.destacado && (
                    <div>
                      <Badge tone="info">{a.destacado}</Badge>
                    </div>
                  )}
                  <Button variant="secondary" fullWidth iconEnd={<ExternalLink />}>
                    Ver en {a.tienda}
                  </Button>
                </CardContent>
              </Card>
            ))}
        </div>
      </main>
    </>
  );
}
