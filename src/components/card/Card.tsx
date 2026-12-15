import type { HTMLAttributes } from "react";
import { Slot } from "radix-ui";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/cn";

const cardVariants = cva(
  "flex flex-col gap-(--card-gap) p-(--card-padding) rounded-(--card-radius) bg-(--card-bg) text-content-default",
  {
    variants: {
      variant: {
        elevated: "shadow-(--card-shadow) border border-(color:--card-edge)",
        outlined: "border border-(color:--card-border)",
      },
      interactive: {
        true: "cursor-pointer transition-colors duration-(--motion-duration-fast) ease-standard hover:bg-surface-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-line-focus",
      },
    },
    defaultVariants: { variant: "elevated" },
  },
);

export type CardVariant = "elevated" | "outlined";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** elevated sobre fondos subtle; outlined sobre el fondo por defecto o en listas densas. */
  variant?: CardVariant;
  /** Toda la tarjeta lleva a otra vista. Úsalo con asChild y un enlace o botón. */
  interactive?: boolean;
  /** Renderiza el hijo (por ejemplo, un enlace) con el aspecto de la tarjeta. */
  asChild?: boolean;
}

/** Contenedor que agrupa información de un mismo objeto (un producto, un ticket). */
export function Card({ variant, interactive, asChild, className, ...props }: CardProps) {
  const Comp = asChild ? Slot.Root : "div";
  return <Comp className={cn(cardVariants({ variant, interactive }), className)} {...props} />;
}

/** Cabecera: título, descripción y, opcionalmente, un badge o acción a la derecha. */
export function CardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex items-start justify-between gap-inline-md", className)} {...props} />;
}

export function CardTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={cn("text-title-sm text-content-default", className)} {...props} />;
}

export function CardDescription({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn("text-body-sm text-content-muted", className)} {...props} />;
}

export function CardContent({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex flex-col gap-stack-sm", className)} {...props} />;
}

/** Pie: acciones de la tarjeta, alineadas a la derecha. */
export function CardFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex items-center justify-end gap-inline-md pt-stack-sm", className)} {...props} />;
}
