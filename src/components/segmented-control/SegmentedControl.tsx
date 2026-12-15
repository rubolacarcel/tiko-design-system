import { ToggleGroup } from "radix-ui";
import { cn } from "../../lib/cn";

export interface SegmentedControlItem {
  /** Identificador del segmento. */
  value: string;
  /** Texto corto (una o dos palabras). */
  label: string;
}

export interface SegmentedControlProps {
  /** Entre 2 y 5 segmentos. */
  items: SegmentedControlItem[];
  /** Segmento seleccionado (controlado). */
  value?: string;
  /** Segmento inicial si no se controla. */
  defaultValue?: string;
  /** Se llama al elegir otro segmento. Nunca queda ninguno sin seleccionar. */
  onValueChange?: (value: string) => void;
  /** Qué se elige, para lectores de pantalla (por ejemplo, "Filtrar tickets"). */
  label: string;
  /** Ocupa todo el ancho disponible. */
  fullWidth?: boolean;
  className?: string;
}

/** Control segmentado de iOS: cambia entre vistas o filtros de la misma pantalla. */
export function SegmentedControl({ items, value, defaultValue, onValueChange, label, fullWidth = true, className }: SegmentedControlProps) {
  return (
    <ToggleGroup.Root
      type="single"
      value={value}
      defaultValue={defaultValue ?? (value === undefined ? items[0]?.value : undefined)}
      // Como en iOS, pulsar el segmento ya elegido no lo deselecciona.
      onValueChange={(v) => v && onValueChange?.(v)}
      aria-label={label}
      className={cn(
        "grid auto-cols-fr grid-flow-col h-(--segmented-control-height) p-(--segmented-control-padding)",
        "rounded-(--segmented-control-radius) bg-(--segmented-control-track-bg)",
        fullWidth ? "w-full" : "w-fit",
        className,
      )}
    >
      {items.map((item) => (
        <ToggleGroup.Item
          key={item.value}
          value={item.value}
          className={cn(
            "relative flex items-center justify-center px-(--segmented-control-padding) text-body-sm text-(color:--segmented-control-fg) cursor-pointer select-none truncate",
            "rounded-(--segmented-control-radius) transition-colors duration-(--segmented-control-duration) ease-standard",
            "data-[state=on]:bg-(--segmented-control-segment-bg) data-[state=on]:shadow-(--segmented-control-shadow) data-[state=on]:font-semibold",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(color:--segmented-control-focus-ring)",
          )}
        >
          {item.label}
        </ToggleGroup.Item>
      ))}
    </ToggleGroup.Root>
  );
}
