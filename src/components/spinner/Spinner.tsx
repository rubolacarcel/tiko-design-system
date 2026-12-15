import { cn } from "../../lib/cn";
import { defineTextos, useTextos } from "../../i18n";

const textos = defineTextos({ es: { label: "Cargando" }, en: { label: "Loading" } });

export type SpinnerSize = "sm" | "md" | "lg";

export interface SpinnerProps {
  /** Tamaño del icono. */
  size?: SpinnerSize;
  /** Texto para lectores de pantalla. Por defecto, «Cargando» («Loading» en inglés). */
  label?: string;
  /** Usa el color del texto del padre (dentro de un botón, por ejemplo). */
  inheritColor?: boolean;
  className?: string;
}

const sizes: Record<SpinnerSize, string> = {
  sm: "size-icon-sm",
  md: "size-icon-md",
  lg: "size-icon-lg",
};

/** Indicador de carga indeterminado. */
export function Spinner({ size = "md", label, inheritColor = false, className }: SpinnerProps) {
  const t = useTextos(textos);
  return (
    <span role="status" className={cn("inline-flex", sizes[size], className)}>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className={cn("size-full animate-spin", !inheritColor && "text-(color:--spinner-color)")}
      >
        <circle cx="12" cy="12" r="9" strokeWidth="3" className={inheritColor ? "stroke-current opacity-(--opacity-scrim)" : "stroke-(--spinner-track)"} />
        <path d="M21 12a9 9 0 0 0-9-9" strokeWidth="3" strokeLinecap="round" className="stroke-current" />
      </svg>
      <span className="sr-only">{label ?? t.label}</span>
    </span>
  );
}
