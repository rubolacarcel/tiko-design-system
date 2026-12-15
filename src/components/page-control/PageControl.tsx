import type { KeyboardEvent, MouseEvent } from "react";
import { cn } from "../../lib/cn";
import { defineTextos, useTextos } from "../../i18n";

const textos = defineTextos({
  es: {
    label: "Página",
    pagina: (n: number, total: number) => `Página ${n} de ${total}`,
  },
  en: {
    label: "Page",
    pagina: (n: number, total: number) => `Page ${n} of ${total}`,
  },
});

export interface PageControlProps {
  /** Número de páginas (puntos). */
  count: number;
  /** Página actual, empezando en 0. */
  value: number;
  /** Se llama con la página nueva al tocar a un lado del punto actual o al usar las flechas del teclado. */
  onValueChange?: (page: number) => void;
  /** Nombre accesible del control. Por defecto, «Página». */
  label?: string;
  className?: string;
}

/**
 * Puntos de paginación de iOS (UIPageControl): dicen en qué página de un carrusel estás.
 * Como en iOS, es un único control: tocar a la izquierda del punto actual va a la página anterior
 * y a la derecha, a la siguiente. Con teclado y lector de pantalla se ajusta con las flechas.
 */
export function PageControl({ count, value, onValueChange, label, className }: PageControlProps) {
  const t = useTextos(textos);
  const ir = (page: number) => {
    const p = Math.min(count - 1, Math.max(0, page));
    if (p !== value) onValueChange?.(p);
  };

  const onClick = (e: MouseEvent<HTMLDivElement>) => {
    const caja = e.currentTarget.getBoundingClientRect();
    const actual = e.currentTarget.querySelector<HTMLElement>("[data-current]")?.getBoundingClientRect();
    const centro = actual ? actual.left + actual.width / 2 : caja.left + caja.width / 2;
    ir(e.clientX < centro ? value - 1 : value + 1);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const destino: Record<string, number> = {
      ArrowLeft: value - 1,
      ArrowDown: value - 1,
      ArrowRight: value + 1,
      ArrowUp: value + 1,
      Home: 0,
      End: count - 1,
    };
    if (e.key in destino) {
      e.preventDefault();
      ir(destino[e.key]);
    }
  };

  return (
    <div
      role="slider"
      tabIndex={0}
      aria-label={label ?? t.label}
      aria-valuemin={1}
      aria-valuemax={count}
      aria-valuenow={value + 1}
      aria-valuetext={t.pagina(value + 1, count)}
      onClick={onClick}
      onKeyDown={onKeyDown}
      className={cn(
        "inline-flex h-(--page-control-height) cursor-pointer items-center justify-center gap-(--page-control-gap) rounded-(--page-control-radius) px-(--page-control-padding) select-none",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(color:--page-control-focus-ring)",
        className,
      )}
    >
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          aria-hidden
          data-current={i === value || undefined}
          className={cn(
            "size-(--page-control-dot) shrink-0 rounded-(--page-control-radius) transition-colors duration-(--motion-duration-fast) motion-reduce:transition-none",
            i === value ? "bg-(--page-control-current)" : "bg-(--page-control-other)",
          )}
        />
      ))}
    </div>
  );
}
