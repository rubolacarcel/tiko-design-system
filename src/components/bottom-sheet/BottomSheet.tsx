import type { ReactNode } from "react";
import { Dialog } from "radix-ui";
import { X } from "lucide-react";
import { cn } from "../../lib/cn";
import { defineTextos, useTextos } from "../../i18n";

const textos = defineTextos({ es: { close: "Cerrar" }, en: { close: "Close" } });

export interface BottomSheetProps {
  /** Abierta o cerrada (controlado). */
  open?: boolean;
  /** Estado inicial si no se controla. */
  defaultOpen?: boolean;
  /** Se llama al abrir o cerrar (botón cerrar, velo o Escape). */
  onOpenChange?: (open: boolean) => void;
  /** Elemento que abre la hoja (normalmente un Button). Se envuelve con Dialog.Trigger. */
  trigger?: ReactNode;
  /** Título de la hoja. Obligatorio: es el nombre del diálogo para lectores de pantalla. */
  title: string;
  /** Frase bajo el título. */
  description?: string;
  /** Contenido de la hoja. */
  children?: ReactNode;
  /** Dónde se monta la hoja. Por defecto, el body. En Storybook, la pantalla del marco de iPhone. */
  container?: HTMLElement | null;
}

/**
 * Hoja inferior de iOS: sube desde abajo sobre un velo, con asa, título y botón cerrar.
 * Para una tarea corta sin salir de la pantalla (filtrar, elegir una opción, ver un detalle).
 */
export function BottomSheet({ open, defaultOpen, onOpenChange, trigger, title, description, children, container }: BottomSheetProps) {
  const t = useTextos(textos);
  return (
    <Dialog.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      {trigger && <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>}
      <Dialog.Portal container={container ?? undefined}>
        <Dialog.Overlay className="fixed inset-none z-40 bg-(--bottom-sheet-scrim) opacity-(--opacity-scrim) animate-fade-in" />
        <Dialog.Content
          className={cn(
            "fixed inset-x-none bottom-none z-50 mx-auto flex max-h-full w-full max-w-(--bottom-sheet-max-width) flex-col",
            "rounded-t-(--bottom-sheet-radius) bg-(--bottom-sheet-bg) shadow-(--bottom-sheet-shadow) text-content-default",
            "px-(--bottom-sheet-padding) pb-safe-bottom animate-sheet-in focus:outline-none",
          )}
        >
          <div className="flex justify-center py-(--bottom-sheet-padding)" aria-hidden="true">
            <span className="h-(--bottom-sheet-grabber-height) w-(--bottom-sheet-grabber-width) rounded-pill bg-(--bottom-sheet-grabber)" />
          </div>
          <div className="flex items-start gap-(--bottom-sheet-padding)">
            <div className="flex flex-1 flex-col">
              <Dialog.Title className="text-title-md text-(color:--bottom-sheet-title-fg)">{title}</Dialog.Title>
              {description ? (
                <Dialog.Description className="text-body-sm text-(color:--bottom-sheet-description-fg)">{description}</Dialog.Description>
              ) : null}
            </div>
            <Dialog.Close
              aria-label={t.close}
              className={cn(
                "inline-flex size-(--bottom-sheet-close-size) shrink-0 items-center justify-center rounded-pill cursor-pointer",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(color:--bottom-sheet-focus-ring)",
              )}
            >
              <span className="inline-flex rounded-pill bg-(--bottom-sheet-close-bg) p-inset-xs text-(color:--bottom-sheet-close-fg)">
                <X aria-hidden="true" className="size-(--bottom-sheet-icon-size)" />
              </span>
            </Dialog.Close>
          </div>
          <div className="flex flex-col gap-(--bottom-sheet-gap) overflow-auto py-(--bottom-sheet-gap)">{children}</div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
