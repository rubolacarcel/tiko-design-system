import type { ReactNode } from "react";
import { AlertDialog } from "radix-ui";
import { cn } from "../../lib/cn";

export type AlertActionStyle = "default" | "cancel" | "destructive";

export interface AlertAction {
  /** Texto del botón. Un verbo corto: "Eliminar". */
  label: string;
  /** default: acción normal. cancel: cierra sin hacer nada (en negrita). destructive: borra o no se puede deshacer (rojo). */
  style?: AlertActionStyle;
  /** Se llama al pulsarlo. La alerta se cierra sola. */
  onSelect?: () => void;
}

export interface AlertProps {
  /** Abierta o cerrada (controlado). */
  open?: boolean;
  /** Se llama al abrir o cerrar. */
  onOpenChange?: (open: boolean) => void;
  /** Elemento que la abre. Se envuelve con AlertDialog.Trigger. */
  trigger?: ReactNode;
  /** Título: una pregunta o un hecho corto. */
  title: string;
  /** Mensaje que explica la consecuencia. */
  message?: string;
  /** Uno o dos botones (tres como máximo). Con dos, van en fila; con más, en columna. */
  actions: AlertAction[];
  /** Dónde se monta. Por defecto, el body. En Storybook, la pantalla del marco de iPhone. */
  container?: HTMLElement | null;
}

/** Alerta de iOS: interrumpe para confirmar algo importante o avisar de un error. */
export function Alert({ open, onOpenChange, trigger, title, message, actions, container }: AlertProps) {
  const inRow = actions.length === 2;
  return (
    <AlertDialog.Root open={open} onOpenChange={onOpenChange}>
      {trigger && <AlertDialog.Trigger asChild>{trigger}</AlertDialog.Trigger>}
      <AlertDialog.Portal container={container ?? undefined}>
        <AlertDialog.Overlay className="fixed inset-none z-40 bg-(--alert-scrim) opacity-(--opacity-scrim) animate-fade-in" />
        <div className="fixed inset-none z-50 flex items-center justify-center px-(--alert-margin) pointer-events-none">
          <AlertDialog.Content
            className={cn(
              "pointer-events-auto flex w-full max-w-(--alert-max-width) flex-col overflow-hidden text-center animate-fade-in focus:outline-none",
              "rounded-(--alert-radius) bg-(--alert-bg) backdrop-blur-(--alert-blur) shadow-(--alert-shadow)",
            )}
          >
            <div className="flex flex-col gap-(--alert-gap) p-(--alert-padding)">
              <AlertDialog.Title className="text-title-sm text-(color:--alert-title-fg)">{title}</AlertDialog.Title>
              {message ? <AlertDialog.Description className="text-footnote text-(color:--alert-message-fg)">{message}</AlertDialog.Description> : null}
            </div>
            <div
              className={cn(
                "border-t border-(color:--alert-separator)",
                inRow ? "grid grid-cols-2 divide-x divide-(color:--alert-separator)" : "flex flex-col divide-y divide-(color:--alert-separator)",
              )}
            >
              {actions.map((a) => {
                const Button = a.style === "cancel" ? AlertDialog.Cancel : AlertDialog.Action;
                return (
                  <Button
                    key={a.label}
                    onClick={a.onSelect}
                    className={cn(
                      "flex h-(--alert-action-height) items-center justify-center px-(--alert-padding) text-body cursor-pointer select-none",
                      "active:bg-(--alert-bg-pressed) focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(color:--alert-focus-ring)",
                      a.style === "destructive" ? "text-(color:--alert-destructive-fg)" : "text-(color:--alert-action-fg)",
                      a.style === "cancel" && "font-semibold",
                    )}
                  >
                    {a.label}
                  </Button>
                );
              })}
            </div>
          </AlertDialog.Content>
        </div>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
