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
  useFormato,
  useTextos,
} from "../../index";
import { textos, type Categoria } from "./textos";
import { logos } from "./logos";

export function Accesorios({ onBack }: { onBack?: () => void }) {
  const t = useTextos(textos);
  const f = useFormato();
  const [categoria, setCategoria] = useState<Categoria>("mandos");

  return (
    <>
      <NavigationBar variant="inline" title={t.titulo} backLabel={t.volver} onBack={onBack} />
      <main className="flex flex-1 flex-col gap-stack-md overflow-auto px-screen-gutter pt-stack-md pb-safe-bottom">
        <p className="text-body-sm text-content-muted">{t.intro}</p>
        <SegmentedControl
          label={t.tipo}
          fullWidth
          value={categoria}
          onValueChange={(v) => setCategoria(v as Categoria)}
          items={[
            { value: "mandos", label: t.categorias.mandos },
            { value: "audio", label: t.categorias.audio },
            { value: "almacenamiento", label: t.categorias.almacenamiento },
          ]}
        />
        <div className="flex flex-col gap-stack-md pb-stack-lg">
          {t.accesorios
            .filter((a) => a.categoria === categoria)
            .map((a) => (
              <Card key={a.nombre}>
                <CardHeader>
                  <div className="flex items-center gap-inline-md">
                    <BrandLogo name={a.marca} src={logos[a.marca]} size="md" />
                    <div className="flex flex-col gap-stack-xs">
                      <CardTitle>{a.nombre}</CardTitle>
                      <CardDescription>
                        {f.precio(a.precio)} · {a.tienda}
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
                    {t.verEn(a.tienda)}
                  </Button>
                </CardContent>
              </Card>
            ))}
        </div>
      </main>
    </>
  );
}
