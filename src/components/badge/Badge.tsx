import type { HTMLAttributes, ReactNode } from "react";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/cn";

const badgeVariants = cva(
  "inline-flex items-center gap-inline-xs rounded-(--badge-radius) px-(--badge-padding-x) py-(--badge-padding-y) text-caption whitespace-nowrap",
  {
    variants: {
      tone: {
        neutral: "bg-(--badge-neutral-bg) text-(color:--badge-neutral-fg)",
        success: "bg-(--badge-success-bg) text-(color:--badge-success-fg)",
        warning: "bg-(--badge-warning-bg) text-(color:--badge-warning-fg)",
        danger: "bg-(--badge-danger-bg) text-(color:--badge-danger-fg)",
        info: "bg-(--badge-info-bg) text-(color:--badge-info-fg)",
      },
    },
    defaultVariants: { tone: "neutral" },
  },
);

export type BadgeTone = "neutral" | "success" | "warning" | "danger" | "info";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** Significado del estado. El color nunca es la única pista: el texto debe decirlo también. */
  tone?: BadgeTone;
  /** Icono pequeño opcional antes del texto. */
  icon?: ReactNode;
}

/** Etiqueta corta de estado o categoría. No es interactiva. */
export function Badge({ tone, icon, className, children, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ tone }), className)} {...props}>
      {icon && <span className="inline-flex size-icon-sm shrink-0 *:size-full" aria-hidden="true">{icon}</span>}
      {children}
    </span>
  );
}
