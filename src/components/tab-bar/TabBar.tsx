import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";
import { defineTextos, useTextos } from "../../i18n";

const textos = defineTextos({
  es: { label: "Secciones", avisos: (n: string) => `${n} avisos` },
  en: { label: "Sections", avisos: (n: string) => `${n} notifications` },
});

export interface TabBarItem {
  /** Identificador de la pestaña. */
  value: string;
  /** Texto bajo el icono. Una palabra. */
  label: string;
  /** Icono de lucide-react. */
  icon: ReactNode;
  /** Número de avisos pendientes. 0 o nada: no se muestra. */
  badge?: number;
}

export interface TabBarProps extends Omit<HTMLAttributes<HTMLElement>, "onChange"> {
  /** Entre 2 y 5 pestañas: las secciones principales de la app. */
  items: TabBarItem[];
  /** Pestaña seleccionada. */
  value: string;
  /** Se llama al pulsar una pestaña. */
  onValueChange?: (value: string) => void;
  /** Nombre de la navegación para lectores de pantalla. Por defecto, «Secciones» («Sections» en inglés). */
  label?: string;
  /** Muestra el texto bajo cada icono. Sin texto, cada pestaña lleva su nombre como aria-label. */
  showLabels?: boolean;
}

/**
 * Barra de pestañas flotante (estilo iOS 26): una cápsula de cristal sobre el contenido, con la
 * pestaña activa resaltada en una píldora. Va pegada abajo, dentro de la zona segura inferior.
 * Flota sobre la pantalla: el contenido debe reservar espacio al final (pb-screen-tab-bar-clearance en el contenido y pb-safe-bottom en el contenedor que hace scroll).
 */
export function TabBar({ items, value, onValueChange, label, showLabels = true, className, ...props }: TabBarProps) {
  const t = useTextos(textos);
  return (
    <nav
      aria-label={label ?? t.label}
      className={cn("pointer-events-none absolute inset-x-none bottom-none z-30 px-(--tab-bar-margin-x) pb-safe-bottom", className)}
      {...props}
    >
      <ul
        className={cn(
          "pointer-events-auto flex h-(--tab-bar-height) items-stretch p-(--tab-bar-padding)",
          "rounded-(--tab-bar-radius) border border-(color:--tab-bar-edge) bg-(--tab-bar-bg) backdrop-blur-(--tab-bar-blur) shadow-(--tab-bar-shadow)",
        )}
      >
        {items.map((item) => {
          const selected = item.value === value;
          const count = item.badge && item.badge > 0 ? (item.badge > 99 ? "99+" : String(item.badge)) : null;
          return (
            <li key={item.value} className="flex flex-1 justify-center">
              <button
                type="button"
                aria-current={selected ? "page" : undefined}
                aria-label={showLabels ? undefined : count ? `${item.label}, ${t.avisos(count)}` : item.label}
                onClick={() => onValueChange?.(item.value)}
                className={cn(
                  "flex min-w-(--tab-bar-item-min-width) flex-1 flex-col items-center justify-center gap-(--tab-bar-gap) cursor-pointer select-none",
                  "rounded-(--tab-bar-radius) transition-colors duration-(--motion-duration-fast) ease-standard",
                  "text-caption-sm text-(color:--tab-bar-item-fg)",
                  "aria-[current=page]:bg-(--tab-bar-item-bg-selected) aria-[current=page]:text-(color:--tab-bar-item-fg-selected) aria-[current=page]:font-semibold",
                  "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(color:--tab-bar-focus-ring)",
                )}
              >
                <span className="relative inline-flex size-(--tab-bar-icon-size)" aria-hidden="true">
                  <span className="inline-flex size-full *:size-full">{item.icon}</span>
                  {count && (
                    <span
                      className={cn(
                        "absolute bottom-full left-full -translate-x-(--tab-bar-badge-overlap) translate-y-(--tab-bar-badge-offset-y) inline-flex items-center justify-center",
                        "min-w-(--tab-bar-badge-size) h-(--tab-bar-badge-size) px-(--tab-bar-badge-padding-x) rounded-(--tab-bar-badge-radius)",
                        "bg-(--tab-bar-badge-bg) text-caption-sm leading-(--tab-bar-badge-size) font-semibold tabular-nums text-(color:--tab-bar-badge-fg)",
                        "ring-2 ring-(color:--tab-bar-badge-ring)",
                      )}
                    >
                      {count}
                    </span>
                  )}
                </span>
                {showLabels && <span>{item.label}</span>}
                {showLabels && count && <span className="sr-only">, {t.avisos(count)}</span>}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
