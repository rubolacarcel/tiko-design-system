import type { ReactNode } from "react";
import { AlertDialog } from "radix-ui";
import { cn } from "../../lib/cn";
import { defineTextos, useTextos } from "../../i18n";

const textos = defineTextos({ es: { cancel: "Cancelar" }, en: { cancel: "Cancel" } });

export interface ActionSheetAction {
  /** Texto de la acción. Un verbo: "Compartir ticket". */
  label: string;
  /** Se llama al elegirla. La hoja se cierra sola. */
  onSelect: () => void;
  /** Acción que borra o no se puede deshacer: texto rojo. */
  destructive?: boolean;
}

export interface ActionSheetProps {
  /** Abierta o cerrada (controlado). */
  open?: boolean;
  /** Se llama al abrir o cerrar. */
  onOpenChange?: (open: boolean) => void;
  /** Elemento que abre la hoja. Se envuelve con AlertDialog.Trigger. */
  trigger?: ReactNode;
  /** Título corto sobre las acciones. Si falta, se usa solo para lectores de pantalla. */
  title: string;
  /** Mensaje bajo el título (por ejemplo, qué pasa si borras). */
  message?: string;
  /** Entre 1 y 5 acciones. La destructiva va la última. */
  actions: ActionSheetAction[];
  /** Texto del botón que cierra sin hacer nada. Por defecto, «Cancelar» («Cancel» en inglés). */
  cancelLabel?: string;
  /** Oculta el título visualmente (sigue disponible para lectores de pantalla). */
  hideTitle?: boolean;
  /** Dónde se monta. Por defecto, el body. En Storybook, la pantalla del marco de iPhone. */
  container?: HTMLElement | null;
}

const actionClasses = cn(
  "flex h-(--action-sheet-action-height) w-full items-center justify-center px-(--action-sheet-padding) text-body cursor-pointer select-none",
  "active:bg-(--action-sheet-bg-pressed)",
  "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(color:--action-sheet-focus-ring)",
);

/**
 * Action sheet de iOS: un grupo de acciones que sube desde abajo, con un botón Cancelar aparte.
 * Para elegir qué hacer con algo (compartir, editar, eliminar un ticket).
 */
export function ActionSheet({
  open,
  onOpenChange,
  trigger,
  title,
  message,
  actions,
  cancelLabel,
  hideTitle = false,
  container,
}: ActionSheetProps) {
  const t = useTextos(textos);
  const group = "overflow-hidden rounded-(--action-sheet-radius) bg-(--action-sheet-bg) backdrop-blur-(--action-sheet-blur)";
  return (
    <AlertDialog.Root open={open} onOpenChange={onOpenChange}>
      {trigger && <AlertDialog.Trigger asChild>{trigger}</AlertDialog.Trigger>}
      <AlertDialog.Portal container={container ?? undefined}>
        <AlertDialog.Overlay className="fixed inset-none z-40 bg-(--action-sheet-scrim) opacity-(--opacity-scrim) animate-fade-in" />
        <AlertDialog.Content
          className={cn(
            "fixed inset-x-none bottom-none z-50 mx-auto flex w-full max-w-(--action-sheet-max-width) flex-col gap-(--action-sheet-margin)",
            "px-(--action-sheet-margin) pb-safe-bottom animate-sheet-in focus:outline-none",
          )}
        >
          <div className={cn(group, "flex flex-col divide-y divide-(color:--action-sheet-separator)")}>
            <div className={cn("flex flex-col items-center px-(--action-sheet-padding) py-(--action-sheet-padding) text-center", hideTitle && !message && "sr-only")}>
              <AlertDialog.Title className={cn("text-footnote font-semibold text-(color:--action-sheet-title-fg)", hideTitle && "sr-only")}>
                {title}
              </AlertDialog.Title>
              {message ? (
                <AlertDialog.Description className="text-footnote text-(color:--action-sheet-title-fg)">{message}</AlertDialog.Description>
              ) : null}
            </div>
            {actions.map((a) => (
              <AlertDialog.Action
                key={a.label}
                onClick={a.onSelect}
                className={cn(actionClasses, a.destructive ? "text-(color:--action-sheet-destructive-fg)" : "text-(color:--action-sheet-action-fg)")}
              >
                {a.label}
              </AlertDialog.Action>
            ))}
          </div>
          <AlertDialog.Cancel className={cn(group, actionClasses, "text-title-sm text-(color:--action-sheet-action-fg)")}>{cancelLabel ?? t.cancel}</AlertDialog.Cancel>
          <span aria-hidden="true" />
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
