// Pantalla 15: bienvenida. Lo primero que se ve al abrir Tiko por primera vez: cuatro páginas que se
// pasan deslizando (o con «Continuar») y explican cómo funciona la app con piezas reales de la interfaz:
// escanear el ticket, ver las garantías, recibir avisos y proteger la compra. La tercera pide permiso
// para enviar notificaciones con la alerta del sistema, como hacen las apps de iOS.
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Bell, Receipt, ScanLine } from "lucide-react";
import { Alert, Badge, BrandLogo, Button, Card, List, ListItem, PageControl, useFormato, useTextos } from "../../index";
import { logos } from "./logos";
import { textos } from "./textos";

export interface BienvenidaProps {
  /** Se llama al terminar o al saltar la bienvenida. `avisos` dice si la persona permitió las notificaciones (undefined si no se le preguntó). */
  onDone?: (avisos?: boolean) => void;
  /** Página con la que empieza (0 a 3). Útil para ver cada página en Storybook. */
  paginaInicial?: number;
  /** Pantalla del iPhone, para que la alerta de permiso se abra dentro del marco. */
  container?: HTMLElement | null;
}

const PAGINAS = 4;
const AVISOS = 2;

export function Bienvenida({ onDone, paginaInicial = 0, container }: BienvenidaProps) {
  const t = useTextos(textos);
  const f = useFormato();
  const carrusel = useRef<HTMLDivElement>(null);
  const [pagina, setPagina] = useState(paginaInicial);
  const [permiso, setPermiso] = useState(false);
  const [avisos, setAvisos] = useState<boolean | undefined>(undefined);
  const ultima = pagina === PAGINAS - 1;

  const ir = (p: number, suave = true) => {
    const el = carrusel.current;
    setPagina(p);
    el?.scrollTo({
      left: p * el.clientWidth,
      behavior: suave ? "smooth" : "auto",
    });
  };
  // Si empieza en otra página (Storybook), coloca el carrusel en ella sin animación.
  useEffect(() => {
    const el = carrusel.current;
    if (el && paginaInicial) el.scrollTo({ left: paginaInicial * el.clientWidth });
  }, [paginaInicial]);
  const alDeslizar = () => {
    const el = carrusel.current;
    if (el && el.clientWidth) setPagina(Math.round(el.scrollLeft / el.clientWidth));
  };
  const responder = (permitir: boolean) => () => {
    setAvisos(permitir);
    ir(AVISOS + 1);
  };
  const siguiente = () => {
    if (pagina === AVISOS && avisos === undefined) return setPermiso(true);
    if (ultima) return onDone?.(avisos);
    ir(pagina + 1);
  };
  const boton = ultima ? t.empezar : pagina === AVISOS && avisos === undefined ? t.avisos.boton : t.continuar;

  const paginas: { titulo: string; texto: string; ilustracion: ReactNode }[] = [
    {
      ...t.escanear,
      ilustracion: (
        <div className="flex w-full flex-col items-center gap-stack-md">
          <Badge tone="success" icon={<ScanLine />}>
            {t.escanear.detectado}
          </Badge>
          <List className="w-full">
            <ListItem
              leading={<BrandLogo name={t.escanear.tienda} src={logos[t.escanear.tienda]} size="md" decorative />}
              title={t.escanear.producto}
              subtitle={t.escanear.tienda}
            />
            <ListItem title={t.escanear.fecha} value={f.fecha("2025-03-12")} />
            <ListItem title={t.escanear.precio} value={f.precio(449.99)} />
            <ListItem title={t.escanear.garantia} value={t.escanear.garantiaValor} />
          </List>
        </div>
      ),
    },
    {
      ...t.garantias,
      ilustracion: (
        <List header={t.garantias.cabecera} className="w-full">
          {t.garantias.filas.map((g) => (
            <ListItem
              key={g.producto}
              leading={<BrandLogo name={g.tienda} src={logos[g.tienda]} size="md" decorative />}
              title={g.producto}
              subtitle={g.tienda}
              trailing={<Badge tone={g.tono}>{g.quedan}</Badge>}
            />
          ))}
        </List>
      ),
    },
    {
      ...t.avisos,
      ilustracion: (
        <List className="w-full">
          <ListItem
            icon={<Bell />}
            iconTone="red"
            title={t.avisos.aviso1.titulo}
            meta={t.avisos.ahora}
            subtitle={t.avisos.aviso1.mensaje}
            subtitleLines={2}
            unread
          />
          <ListItem
            icon={<Receipt />}
            iconTone="blue"
            title={t.avisos.aviso2.titulo}
            meta={t.avisos.ayer}
            subtitle={t.avisos.aviso2.mensaje(f.mesAno("2028-03-12"))}
            subtitleLines={2}
          />
        </List>
      ),
    },
    {
      ...t.seguro,
      ilustracion: (
        <div className="flex w-full flex-col gap-stack-md">
          <Card>
            <div className="flex flex-col gap-stack-md">
              <div className="flex items-center gap-inline-md">
                <BrandLogo name={t.seguro.marca} src={logos[t.seguro.marca]} size="lg" decorative />
                <div className="flex min-w-none flex-1 flex-col gap-stack-xs">
                  <p className="truncate text-title-sm text-content-default">{t.seguro.marca}</p>
                  <p className="truncate text-footnote text-content-muted">{t.seguro.oferta}</p>
                </div>
                <Badge tone="info">{t.seguro.recomendado}</Badge>
              </div>
              <div className="flex flex-col gap-stack-xs">
                <p className="text-body-sm text-content-muted">{t.seguro.para}</p>
                <p className="text-title-md text-content-default">{t.seguro.desde(f.precio(4.99))}</p>
              </div>
            </div>
          </Card>
          <List header={t.seguro.accesorios}>
            {t.seguro.productos.map((a) => (
              <ListItem
                key={a.nombre}
                leading={<BrandLogo name={a.tienda} src={logos[a.tienda]} size="md" decorative />}
                title={a.nombre}
                subtitle={a.tienda}
                value={f.precio(a.precio)}
              />
            ))}
          </List>
        </div>
      ),
    },
  ];

  return (
    <div className="flex min-h-none flex-1 flex-col bg-surface-default pt-safe-top pb-safe-bottom px-safe">
      <h1 className="sr-only">{t.titulo}</h1>
      <div className="flex h-control-md items-center justify-end px-screen-gutter">
        {!ultima && (
          <Button variant="ghost" onClick={() => onDone?.(avisos)}>
            {t.saltar}
          </Button>
        )}
      </div>

      <div
        ref={carrusel}
        aria-label={t.paginas}
        onScroll={alDeslizar}
        className="flex min-h-none flex-1 snap-x snap-mandatory overflow-x-auto overflow-y-hidden scrollbar-none"
      >
        {paginas.map((p, i) => (
          <section
            key={p.titulo}
            aria-label={t.paginaNdeM(i + 1, PAGINAS)}
            aria-hidden={i !== pagina || undefined}
            className="flex w-full shrink-0 snap-center px-screen-gutter pt-stack-sm"
          >
            <div className="flex min-h-none min-w-none flex-1 items-center justify-center rounded-container bg-surface-subtle p-inset-md">{p.ilustracion}</div>
          </section>
        ))}
      </div>

      {/* Los textos de las cuatro páginas ocupan la misma celda: el bloque mide lo que el más largo
          y el título no salta al cambiar de página. Solo se ve (y se lee) el de la página actual. */}
      <div className="grid px-screen-gutter pt-stack-xl">
        {paginas.map((p, i) => (
          <div
            key={p.titulo}
            aria-hidden={i !== pagina || undefined}
            className={`col-start-1 row-start-1 flex flex-col gap-stack-sm px-inset-sm text-center ${i === pagina ? "visible" : "invisible"}`}
          >
            <h2 className="text-title-lg text-content-default">{p.titulo}</h2>
            <p className="text-body text-content-muted">{p.texto}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col items-center gap-stack-md px-screen-gutter pt-stack-lg pb-stack-md">
        <PageControl count={PAGINAS} value={pagina} onValueChange={ir} label={t.paginas} />
        <Button size="lg" fullWidth onClick={siguiente}>
          {boton}
        </Button>
      </div>

      <Alert
        open={permiso}
        onOpenChange={setPermiso}
        container={container}
        title={t.avisos.permiso.titulo}
        message={t.avisos.permiso.mensaje}
        actions={[
          {
            label: t.avisos.permiso.noPermitir,
            style: "cancel",
            onSelect: responder(false),
          },
          { label: t.avisos.permiso.permitir, onSelect: responder(true) },
        ]}
      />
    </div>
  );
}
