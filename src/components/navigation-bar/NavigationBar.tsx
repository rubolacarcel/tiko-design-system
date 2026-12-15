import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from "react";
import { ChevronLeft } from "lucide-react";
import { cn } from "../../lib/cn";
import { defineTextos, useTextos } from "../../i18n";

const textos = defineTextos({
  es: { back: (to: string) => `Volver a ${to}` },
  en: { back: (to: string) => `Back to ${to}` },
});

export type NavigationBarVariant = "large" | "inline";

export interface NavigationBarProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** Título de la pantalla. Es el h1 de la pantalla. */
  title: string;
  /** large: título grande a la izquierda, para la primera pantalla de cada pestaña. inline: título pequeño centrado, para pantallas de detalle. */
  variant?: NavigationBarVariant;
  /** Texto del botón atrás (normalmente el título de la pantalla anterior). Si se da, aparece el botón. */
  backLabel?: string;
  /** Se llama al pulsar el botón atrás. */
  onBack?: () => void;
  /** Acciones a la derecha. Usa NavigationBarButton; máximo dos. */
  actions?: ReactNode;
}

const buttonClasses = cn(
  "inline-flex items-center justify-center gap-(--navigation-bar-gap) min-w-(--navigation-bar-button-size) h-(--navigation-bar-button-size)",
  "text-body text-(color:--navigation-bar-tint) cursor-pointer select-none rounded-control active:opacity-(--opacity-scrim)",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(color:--navigation-bar-focus-ring)",
  "*:[svg]:size-(--navigation-bar-icon-size)",
);

/**
 * Barra de navegación de iOS: título de la pantalla, botón atrás y acciones.
 * Va arriba del todo y respeta la zona segura superior (notch o Dynamic Island).
 */
export function NavigationBar({ title, variant = "large", backLabel, onBack, actions, className, ...props }: NavigationBarProps) {
  const t = useTextos(textos);
  const back = backLabel !== undefined && (
    <button type="button" onClick={onBack} className={cn(buttonClasses, "justify-start")} aria-label={t.back(backLabel)}>
      <ChevronLeft aria-hidden="true" />
      <span className="max-w-full truncate">{backLabel}</span>
    </button>
  );
  const trailing = actions && <div className="flex items-center justify-end gap-(--navigation-bar-gap)">{actions}</div>;

  return (
    <header
      className={cn(
        "shrink-0 pt-safe-top px-safe",
        // Como en iOS: el título grande se apoya en el fondo de la pantalla; la barra inline lleva material y separador.
        variant === "inline" && "bg-(--navigation-bar-bg) backdrop-blur-(--navigation-bar-blur) border-b border-(color:--navigation-bar-separator)",
        className,
      )}
      {...props}
    >
      {variant === "inline" ? (
        <div className="flex h-(--navigation-bar-height) items-center gap-(--navigation-bar-gap) px-(--navigation-bar-padding-x)">
          <div className="flex flex-1 basis-0 overflow-hidden">{back}</div>
          <h1 className="shrink truncate text-title-sm text-(color:--navigation-bar-title-fg)">{title}</h1>
          <div className="flex flex-1 basis-0 justify-end overflow-hidden">{trailing}</div>
        </div>
      ) : (
        <>
          <div className="flex h-(--navigation-bar-height) items-center justify-between px-(--navigation-bar-padding-x)">
            <div className="flex overflow-hidden">{back}</div>
            {trailing}
          </div>
          <h1 className="px-(--navigation-bar-title-padding-x) pb-(--navigation-bar-title-padding-bottom) text-large-title text-(color:--navigation-bar-title-fg)">
            {title}
          </h1>
        </>
      )}
    </header>
  );
}

export interface NavigationBarButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Qué hace el botón. Si hay icono, es su etiqueta accesible; si no, el texto visible. */
  label: string;
  /** Icono de lucide-react. Sin icono, el botón muestra el texto (por ejemplo, "Editar"). */
  icon?: ReactNode;
}

/** Botón de la barra de navegación: icono o texto en el color de acción (tint), con 44 pt de área de toque. */
export function NavigationBarButton({ label, icon, className, ...props }: NavigationBarButtonProps) {
  return (
    <button type="button" aria-label={icon ? label : undefined} className={cn(buttonClasses, className)} {...props}>
      {icon ? <span className="inline-flex" aria-hidden="true">{icon}</span> : label}
    </button>
  );
}
