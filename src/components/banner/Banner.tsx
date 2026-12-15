import type { HTMLAttributes, ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "../../lib/cn";
import { defineTextos, useTextos } from "../../i18n";

const textos = defineTextos({ es: { dismiss: "Cerrar aviso" }, en: { dismiss: "Dismiss" } });

export interface BannerProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** Título corto: qué ha pasado. */
  title: string;
  /** Detalle en una o dos líneas. */
  message?: string;
  /** Elemento a la izquierda: un icono o un BrandLogo pequeño. */
  leading?: ReactNode;
  /** Botón de acción bajo el texto (por ejemplo, "Ver seguro"). */
  action?: { label: string; onClick: () => void };
  /** Si se da, aparece el botón cerrar. */
  onDismiss?: () => void;
  /** urgent: lo anuncian los lectores de pantalla al momento (role=alert). Úsalo solo si hay que actuar ya. */
  urgent?: boolean;
}

/**
 * Aviso tipo banner de iOS: una tarjeta flotante que informa de algo sin interrumpir
 * (garantía a punto de caducar, ticket guardado). La pantalla decide dónde va, normalmente arriba.
 */
export function Banner({ title, message, leading, action, onDismiss, urgent = false, className, ...props }: BannerProps) {
  const t = useTextos(textos);
  const button = cn(
    "inline-flex h-(--banner-button-size) min-w-(--banner-button-size) shrink-0 items-center justify-center cursor-pointer select-none rounded-(--banner-radius)",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(color:--banner-focus-ring)",
  );
  return (
    <div
      role={urgent ? "alert" : "status"}
      className={cn(
        "flex items-start gap-(--banner-gap) py-(--banner-padding) ps-(--banner-padding) pe-(--banner-text-gap)",
        action && "pb-(--banner-action-padding-bottom)",
        "rounded-(--banner-radius) border border-(color:--banner-edge) bg-(--banner-bg) backdrop-blur-(--banner-blur) shadow-(--banner-shadow)",
        className,
      )}
      {...props}
    >
      {leading && <span className="inline-flex shrink-0 items-center">{leading}</span>}
      <div className={cn("flex min-w-none flex-1 flex-col gap-(--banner-text-gap)", !onDismiss && "pe-(--banner-gap)")}>
        <p className="text-title-sm text-(color:--banner-title-fg)">{title}</p>
        {message && <p className="text-body-sm text-(color:--banner-message-fg)">{message}</p>}
        {action && (
          <button type="button" onClick={action.onClick} className={cn(button, "self-start text-label text-(color:--banner-action-fg)")}>
            {action.label}
          </button>
        )}
      </div>
      {onDismiss && (
        <button type="button" aria-label={t.dismiss} onClick={onDismiss} className={cn(button, "-mt-(--banner-gap) text-(color:--banner-close-fg)")}>
          <X aria-hidden="true" className="size-(--banner-icon-size)" />
        </button>
      )}
    </div>
  );
}
