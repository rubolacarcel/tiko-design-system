import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";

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
  /** Nombre de la navegación para lectores de pantalla. */
  label?: string;
}

/**
 * Barra de pestañas de iOS: navegación entre las secciones principales de la app.
 * Va abajo del todo y respeta la zona segura inferior (indicador de inicio).
 */
export function TabBar({ items, value, onValueChange, label = "Secciones", className, ...props }: TabBarProps) {
  return (
    <nav
      aria-label={label}
      className={cn(
        "shrink-0 pb-safe-bottom px-safe border-t border-(color:--tab-bar-separator)",
        "bg-(--tab-bar-bg) backdrop-blur-(--tab-bar-blur)",
        className,
      )}
      {...props}
    >
      <ul className="flex h-(--tab-bar-height) items-stretch">
        {items.map((item) => {
          const selected = item.value === value;
          const count = item.badge && item.badge > 0 ? (item.badge > 99 ? "99+" : String(item.badge)) : null;
          return (
            <li key={item.value} className="flex flex-1 justify-center">
              <button
                type="button"
                aria-current={selected ? "page" : undefined}
                onClick={() => onValueChange?.(item.value)}
                className={cn(
                  "flex min-w-(--tab-bar-item-min-width) flex-1 flex-col items-center justify-center gap-(--tab-bar-gap) cursor-pointer select-none",
                  "text-caption-sm text-(color:--tab-bar-item-fg) aria-[current=page]:text-(color:--tab-bar-item-fg-selected)",
                  "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(color:--tab-bar-focus-ring)",
                )}
              >
                <span className="relative inline-flex size-(--tab-bar-icon-size) *:size-full" aria-hidden="true">
                  {item.icon}
                  {count && (
                    <span
                      className={cn(
                        "absolute bottom-full left-full -translate-x-(--tab-bar-badge-overlap) translate-y-(--tab-bar-badge-overlap) inline-flex items-center justify-center",
                        "min-w-(--tab-bar-badge-size) h-(--tab-bar-badge-size) px-(--tab-bar-badge-padding-x) rounded-(--tab-bar-badge-radius)",
                        "bg-(--tab-bar-badge-bg) text-caption-sm text-(color:--tab-bar-badge-fg)",
                      )}
                    >
                      {count}
                    </span>
                  )}
                </span>
                <span>{item.label}</span>
                {count && <span className="sr-only">, {count} avisos</span>}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
