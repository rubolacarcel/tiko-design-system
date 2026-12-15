import type { ReactNode } from "react";
import { Image as ImageIcon, X, Zap, ZapOff } from "lucide-react";
import { cn } from "../../lib/cn";
import { defineTextos, useTextos } from "../../i18n";

export type CameraScannerStatus = "searching" | "detected" | "capturing";

export interface CameraScannerProps {
  /** Imagen de la cámara: un <video> con el stream o, en el prototipo, una <img>. */
  preview?: ReactNode;
  /** searching: buscando el ticket. detected: ticket encuadrado (marco verde). capturing: guardando la foto. */
  status?: CameraScannerStatus;
  /** Texto de ayuda sobre el marco. Por defecto depende de status. */
  hint?: string;
  /** Flash encendido. */
  flash?: boolean;
  /** Se llama al pulsar el botón del flash. Si falta, no se muestra. */
  onFlashChange?: (flash: boolean) => void;
  /** Se llama al pulsar el disparador. */
  onCapture?: () => void;
  /** Se llama al pulsar el botón de galería. Si falta, no se muestra. */
  onPickFromGallery?: () => void;
  /** Se llama al pulsar cerrar. */
  onClose?: () => void;
  className?: string;
}

const textos = defineTextos({
  es: {
    hint: { searching: "Encuadra el ticket dentro del marco", detected: "Ticket detectado. Mantén el móvil quieto", capturing: "Guardando el ticket…" } as Record<CameraScannerStatus, string>,
    region: "Escanear ticket",
    close: "Cerrar cámara",
    flash: "Flash",
    gallery: "Elegir foto de la galería",
    capture: "Hacer foto del ticket",
  },
  en: {
    hint: { searching: "Fit the receipt inside the frame", detected: "Receipt detected. Hold your phone still", capturing: "Saving the receipt…" },
    region: "Scan receipt",
    close: "Close camera",
    flash: "Flash",
    gallery: "Choose a photo from your library",
    capture: "Take a photo of the receipt",
  },
});

const roundButton = cn(
  "inline-flex size-(--camera-scanner-button-size) shrink-0 items-center justify-center rounded-pill cursor-pointer",
  "bg-(--camera-scanner-control-bg) backdrop-blur-(--camera-scanner-blur) text-(color:--camera-scanner-fg)",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(color:--camera-scanner-focus-ring)",
  "*:size-(--camera-scanner-icon-size)",
);

/**
 * Vista de cámara para escanear un ticket: imagen a pantalla completa, marco del ticket,
 * cerrar, flash, galería y disparador. Siempre oscura, en los dos modos.
 */
export function CameraScanner({
  preview,
  status = "searching",
  hint,
  flash = false,
  onFlashChange,
  onCapture,
  onPickFromGallery,
  onClose,
  className,
}: CameraScannerProps) {
  const t = useTextos(textos);
  const capturing = status === "capturing";
  return (
    <section
      aria-label={t.region}
      className={cn("relative flex size-full flex-col overflow-hidden bg-(--camera-scanner-bg) text-(color:--camera-scanner-fg)", className)}
    >
      {/* Imagen de la cámara, a sangre. */}
      <div className="absolute inset-none *:size-full *:object-cover" aria-hidden="true">
        {preview}
      </div>

      {/* Barra superior. */}
      <div className="relative z-10 flex items-center justify-between px-(--camera-scanner-padding) pt-safe-top">
        <button type="button" aria-label={t.close} onClick={onClose} className={roundButton}>
          <X aria-hidden="true" />
        </button>
        {onFlashChange && (
          <button
            type="button"
            aria-label={t.flash}
            aria-pressed={flash}
            onClick={() => onFlashChange(!flash)}
            className={roundButton}
          >
            {flash ? <Zap aria-hidden="true" /> : <ZapOff aria-hidden="true" />}
          </button>
        )}
      </div>

      {/* Marco del ticket: oscurece todo lo que queda fuera. */}
      <div className="relative flex flex-1 flex-col items-center justify-center gap-(--camera-scanner-gap) px-(--camera-scanner-frame-margin)">
        <div
          className={cn(
            "aspect-3/4 w-full rounded-(--camera-scanner-frame-radius) border-2 shadow-(--camera-scanner-dim)",
            "transition-colors duration-(--motion-duration-base) ease-standard",
            status === "searching" ? "border-(color:--camera-scanner-frame)" : "border-(color:--camera-scanner-frame-detected)",
          )}
          aria-hidden="true"
        />
        <p
          role="status"
          className="rounded-pill bg-(--camera-scanner-control-bg) backdrop-blur-(--camera-scanner-blur) px-(--camera-scanner-hint-padding-x) py-(--camera-scanner-hint-padding-y) text-body-sm"
        >
          {hint ?? t.hint[status]}
        </p>
      </div>

      {/* Barra inferior: galería, disparador y hueco para equilibrar. */}
      <div className="relative z-10 grid grid-cols-3 items-center px-(--camera-scanner-padding) pt-(--camera-scanner-padding) pb-safe-bottom">
        <div className="flex justify-start">
          {onPickFromGallery && (
            <button type="button" aria-label={t.gallery} onClick={onPickFromGallery} className={roundButton}>
              <ImageIcon aria-hidden="true" />
            </button>
          )}
        </div>
        <div className="flex justify-center pb-(--camera-scanner-padding)">
          <button
            type="button"
            aria-label={t.capture}
            onClick={onCapture}
            disabled={capturing}
            aria-busy={capturing || undefined}
            className={cn(
              "inline-flex size-(--camera-scanner-shutter-size) items-center justify-center rounded-pill cursor-pointer",
              "border-2 border-(color:--camera-scanner-fg) p-(--camera-scanner-hint-padding-y)",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(color:--camera-scanner-focus-ring)",
              "disabled:cursor-wait disabled:opacity-(--opacity-scrim)",
            )}
          >
            <span className="size-full rounded-pill bg-(--camera-scanner-fg) transition-transform duration-(--motion-duration-fast) ease-standard active:scale-90" />
          </button>
        </div>
        <div />
      </div>
    </section>
  );
}
