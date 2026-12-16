import type { ReactNode } from "react";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/cn";

const medallion = cva(
  "flex size-(--empty-state-medallion) shrink-0 items-center justify-center rounded-(--empty-state-radius) [&_svg]:size-(--empty-state-icon)",
  {
    variants: {
      tone: {
        brand: "bg-(--empty-state-brand-bg) text-(color:--empty-state-brand-fg)",
        success: "bg-(--empty-state-success-bg) text-(color:--empty-state-success-fg)",
        neutral: "bg-(--empty-state-neutral-bg) text-(color:--empty-state-neutral-fg)",
      },
    },
    defaultVariants: { tone: "brand" },
  },
);

export type EmptyStateTone = "brand" | "success" | "neutral";

export interface EmptyStateProps {
  /** Icono de lucide-react. Va dentro de un círculo de color de 80 px. */
  icon: ReactNode;
  /** Qué pasa, en una frase corta: «Aún no tienes tickets». */
  title: string;
  /** Qué puede hacer la persona o qué va a pasar, en una o dos frases. */
  description?: ReactNode;
  /** Tono del círculo: brand para empezar algo (primera vez), success para «todo hecho», neutral para «sin resultados». */
  tone?: EmptyStateTone;
  /** Botones (Button), apilados y a todo el ancho. Como mucho un primary y uno secundario. */
  actions?: ReactNode;
  /** Nivel del título. Por defecto h2 (el h1 es el de la barra de navegación). */
  headingLevel?: 2 | 3;
  className?: string;
}

/** Estado vacío: lo que se ve cuando una pantalla no tiene nada que enseñar (ContentUnavailableView de iOS). */
export function EmptyState({ icon, title, description, tone, actions, headingLevel = 2, className }: EmptyStateProps) {
  const Heading = headingLevel === 3 ? "h3" : "h2";
  return (
    <section
      aria-label={title}
      className={cn("flex flex-col items-center px-(--empty-state-padding-x) py-(--empty-state-padding-y) text-center", className)}
    >
      <div className={medallion({ tone })} aria-hidden="true">
        {icon}
      </div>
      <div className="mt-(--empty-state-gap-medallion) flex flex-col gap-(--empty-state-gap)">
        <Heading className="text-title-md text-balance text-(color:--empty-state-title-fg)">{title}</Heading>
        {description && <p className="text-body text-pretty text-(color:--empty-state-message-fg)">{description}</p>}
      </div>
      {actions && <div className="mt-(--empty-state-gap-actions) flex w-full flex-col gap-(--empty-state-actions-gap)">{actions}</div>}
    </section>
  );
}
