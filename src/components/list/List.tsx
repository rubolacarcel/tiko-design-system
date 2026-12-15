import type { AnchorHTMLAttributes, HTMLAttributes, ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "../../lib/cn";
import { defineTextos, useTextos } from "../../i18n";

const textos = defineTextos({ es: { sinLeer: "Sin leer" }, en: { sinLeer: "Unread" } });

export interface ListProps extends HTMLAttributes<HTMLElement> {
  /** Cabecera de la sección, encima del grupo (por ejemplo, "Avisos"). */
  header?: string;
  /** Pie de la sección: una nota corta que explica las filas. */
  footer?: string;
  /** Filas: ListItem. */
  children: ReactNode;
}

/** Lista agrupada de iOS (como Ajustes): una sección con cabecera, filas en un bloque redondeado y pie. */
export function List({ header, footer, children, className, ...props }: ListProps) {
  return (
    <section className={cn("flex flex-col gap-(--list-section-gap)", className)} {...props}>
      {header && <h2 className="px-(--list-padding-x) text-footnote text-(color:--list-secondary-fg)">{header}</h2>}
      <ul className="overflow-hidden rounded-(--list-radius) bg-(--list-bg)">{children}</ul>
      {footer && <p className="px-(--list-padding-x) text-footnote text-(color:--list-secondary-fg)">{footer}</p>}
    </section>
  );
}

/** Tonos del icono de color de una fila (como en Ajustes de iOS). */
export type ListItemIconTone = "blue" | "sky" | "green" | "orange" | "red" | "violet" | "gray";

const tileTone: Record<ListItemIconTone, string> = {
  blue: "bg-(--list-tile-blue)",
  sky: "bg-(--list-tile-sky)",
  green: "bg-(--list-tile-green)",
  orange: "bg-(--list-tile-orange)",
  red: "bg-(--list-tile-red)",
  violet: "bg-(--list-tile-violet)",
  gray: "bg-(--list-tile-gray)",
};

export interface ListItemProps {
  /** Texto principal de la fila. */
  title: string;
  /** Segunda línea, más pequeña. */
  subtitle?: string;
  /** Líneas que puede ocupar el subtítulo antes de cortarse con «…». 2 para mensajes (avisos). */
  subtitleLines?: 1 | 2;
  /** Dato pequeño en la línea del título, a la derecha (la hora de un aviso: «9:41», «Ayer»). */
  meta?: string;
  /** Marca la fila como no leída: punto de color junto al título y «Sin leer» para lectores de pantalla. */
  unread?: boolean;
  /** Elemento a la izquierda: un icono o un BrandLogo pequeño. */
  leading?: ReactNode;
  /** Icono de lucide dentro de un cuadrado de color, como en Ajustes de iOS. Se ignora si hay `leading`. */
  icon?: ReactNode;
  /** Color del cuadrado del icono. */
  iconTone?: ListItemIconTone;
  /** Dato corto a la derecha (por ejemplo, "30 días"). */
  value?: string;
  /** Control a la derecha (por ejemplo, un Badge). Para interruptores usa Switch fuera de la lista. */
  trailing?: ReactNode;
  /** Muestra el chevron: la fila lleva a otra pantalla. Por defecto, sí cuando hay onClick o href. */
  chevron?: boolean;
  /** Acción destructiva (Eliminar ticket): texto rojo y sin chevron. */
  destructive?: boolean;
  /** Hace la fila pulsable (botón). */
  onClick?: () => void;
  /** Hace la fila un enlace. */
  href?: string;
  /** Atributos extra del enlace (target, rel). */
  linkProps?: Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">;
  className?: string;
}

/** Fila de una List. */
export function ListItem({
  title,
  subtitle,
  subtitleLines = 1,
  meta,
  unread = false,
  leading,
  icon,
  iconTone = "blue",
  value,
  trailing,
  chevron,
  destructive = false,
  onClick,
  href,
  linkProps,
  className,
}: ListItemProps) {
  const t = useTextos(textos);
  const interactive = Boolean(onClick || href);
  const showChevron = chevron ?? (interactive && !destructive);

  const content = (
    <>
      {leading ? (
        <span className="inline-flex shrink-0 items-center">{leading}</span>
      ) : (
        icon && (
          <span
            aria-hidden="true"
            className={cn(
              "inline-flex size-(--list-tile-size) shrink-0 items-center justify-center rounded-(--list-tile-radius) text-(color:--list-tile-fg)",
              "*:[svg]:size-(--list-tile-icon-size)",
              tileTone[iconTone],
            )}
          >
            {icon}
          </span>
        )
      )}
      <span
        className={cn(
          "flex min-h-(--list-row-min-height) min-w-none flex-1 items-center gap-(--list-gap) py-(--list-padding-y) pe-(--list-padding-x)",
          "border-b border-(color:--list-separator) group-last/item:border-b-0",
        )}
      >
        <span className={cn("flex min-w-none flex-1 flex-col gap-(--list-text-gap) text-start", destructive && "items-center")}>
          <span className="flex min-w-none items-center gap-(--list-meta-gap)">
            {unread && <span className="sr-only">{t.sinLeer}: </span>}
            <span className={cn("min-w-none flex-1", destructive && "text-center", subtitle ? "truncate text-label-sm" : "text-body", destructive ? "text-(color:--list-destructive-fg)" : "text-(color:--list-title-fg)")}>{title}</span>
            {meta && <span className="shrink-0 text-footnote text-(color:--list-secondary-fg)">{meta}</span>}
            {unread && <span aria-hidden="true" className="size-(--list-unread-size) shrink-0 rounded-full bg-(--list-unread)" />}
          </span>
          {subtitle && <span className={cn(subtitleLines === 2 ? "line-clamp-2" : "truncate", "text-footnote text-(color:--list-secondary-fg)")}>{subtitle}</span>}
        </span>
        {value && <span className={cn(subtitle ? "text-footnote" : "text-body", "shrink-0 text-(color:--list-secondary-fg)")}>{value}</span>}
        {trailing && <span className="inline-flex shrink-0 items-center">{trailing}</span>}
        {showChevron && <ChevronRight aria-hidden="true" className="size-(--list-icon-size) shrink-0 text-(color:--list-secondary-fg)" />}
      </span>
    </>
  );

  const rowClasses = "flex w-full items-center gap-(--list-gap) ps-(--list-padding-x)";
  const pressable = cn(
    rowClasses,
    "cursor-pointer select-none active:bg-(--list-bg-pressed)",
    "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(color:--list-focus-ring)",
  );

  return (
    <li className={cn("group/item", className)}>
      {href ? (
        <a href={href} className={pressable} {...linkProps}>
          {content}
        </a>
      ) : onClick ? (
        <button type="button" onClick={onClick} className={pressable}>
          {content}
        </button>
      ) : (
        <div className={rowClasses}>{content}</div>
      )}
    </li>
  );
}
