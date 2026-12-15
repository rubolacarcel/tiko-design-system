import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { Slot } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/cn";
import { Spinner } from "../spinner";

const buttonVariants = cva(
  [
    "relative inline-flex items-center justify-center gap-(--button-gap) whitespace-nowrap select-none",
    "rounded-(--button-radius) text-label cursor-pointer",
    "transition-colors duration-(--motion-duration-fast) ease-standard",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(color:--button-focus-ring)",
    "disabled:cursor-not-allowed aria-disabled:cursor-not-allowed",
  ],
  {
    variants: {
      variant: {
        primary:
          "bg-(--button-primary-bg) text-(color:--button-primary-fg) hover:bg-(--button-primary-bg-hover) active:bg-(--button-primary-bg-pressed)",
        secondary:
          "bg-(--button-secondary-bg) text-(color:--button-secondary-fg) hover:bg-(--button-secondary-bg-hover) active:bg-(--button-secondary-bg-hover)",
        gray: "bg-(--button-gray-bg) text-(color:--button-gray-fg) hover:bg-(--button-gray-bg-hover) active:bg-(--button-gray-bg-hover)",
        glass: [
          "bg-(--button-glass-bg) text-(color:--button-glass-fg) border border-(color:--button-glass-edge)",
          "shadow-(--button-glass-shadow) backdrop-blur-(--button-glass-blur) hover:bg-(--button-glass-bg-hover) active:bg-(--button-glass-bg-hover)",
        ],
        ghost: "bg-transparent text-(color:--button-ghost-fg) hover:bg-(--button-ghost-bg-hover) active:bg-(--button-ghost-bg-hover)",
        danger:
          "bg-(--button-danger-bg) text-(color:--button-danger-fg) hover:bg-(--button-danger-bg-hover) active:bg-(--button-danger-bg-hover)",
      },
      size: {
        sm: "h-(--button-height-sm) px-(--button-padding-x-sm) text-label-sm",
        md: "h-(--button-height-md) px-(--button-padding-x-md)",
        lg: "h-(--button-height-lg) px-(--button-padding-x-lg)",
      },
      fullWidth: { true: "w-full" },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

const disabledClasses = "bg-(--button-disabled-bg) text-(color:--button-disabled-fg) hover:bg-(--button-disabled-bg) active:bg-(--button-disabled-bg)";

export type ButtonVariant = NonNullable<VariantProps<typeof buttonVariants>["variant"]>;
export type ButtonSize = NonNullable<VariantProps<typeof buttonVariants>["size"]>;

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Estilo de iOS 26: primary (Filled), secondary (Tinted), gray (Gray), ghost (Plain), glass (Glass) y danger. Solo un primary por pantalla o por grupo de acciones. */
  variant?: ButtonVariant;
  /** sm solo en escritorio: no llega al área de toque mínima de 44 px. */
  size?: ButtonSize;
  /** Ocupa todo el ancho disponible. Habitual en la acción principal en móvil. */
  fullWidth?: boolean;
  /** Muestra un spinner y bloquea el botón mientras termina una acción. */
  loading?: boolean;
  /** Icono antes de la etiqueta (por ejemplo, de lucide-react). */
  iconStart?: ReactNode;
  /** Icono después de la etiqueta. */
  iconEnd?: ReactNode;
  /** Renderiza el hijo (por ejemplo, un enlace) con el aspecto del botón. */
  asChild?: boolean;
}

/** Botón: lanza una acción. Para navegar a otra página, usa asChild con un enlace. */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant, size, fullWidth, loading = false, iconStart, iconEnd, asChild = false, disabled, className, children, ...props },
  ref,
) {
  const isDisabled = disabled || loading;
  const classes = cn(buttonVariants({ variant, size, fullWidth }), isDisabled && disabledClasses, className);

  if (asChild) {
    return (
      <Slot.Root ref={ref} className={classes} aria-disabled={isDisabled || undefined} {...props}>
        {children}
      </Slot.Root>
    );
  }

  return (
    <button ref={ref} type="button" className={classes} disabled={isDisabled} aria-busy={loading || undefined} {...props}>
      {loading ? <Spinner size="sm" inheritColor label="Cargando" /> : iconStart && <span className="inline-flex size-icon-md shrink-0 *:size-full" aria-hidden="true">{iconStart}</span>}
      {children}
      {!loading && iconEnd && <span className="inline-flex size-icon-md shrink-0 *:size-full" aria-hidden="true">{iconEnd}</span>}
    </button>
  );
});
