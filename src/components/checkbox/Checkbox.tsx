import { useId } from "react";
import { Checkbox as RadixCheckbox, Label } from "radix-ui";
import { Check, Minus } from "lucide-react";
import { cn } from "../../lib/cn";

export type CheckedState = boolean | "indeterminate";

export interface CheckboxProps {
  /** Etiqueta visible. Toda la fila es pulsable, así se cumple el área de toque. */
  label: string;
  /** Texto secundario bajo la etiqueta. */
  description?: string;
  checked?: CheckedState;
  defaultChecked?: CheckedState;
  onCheckedChange?: (checked: CheckedState) => void;
  disabled?: boolean;
  required?: boolean;
  name?: string;
  value?: string;
  id?: string;
  className?: string;
}

/** Casilla para activar una opción independiente o elegir varias de una lista. */
export function Checkbox({ label, description, id, className, ...props }: CheckboxProps) {
  const autoId = useId();
  const boxId = id ?? autoId;
  const descId = description ? `${boxId}-description` : undefined;

  return (
    <div className={cn("flex items-start gap-(--checkbox-gap) min-h-touch-min py-inset-sm", className)}>
      <div className="flex h-(--checkbox-size) items-center">
        <RadixCheckbox.Root
          id={boxId}
          aria-describedby={descId}
          className={cn(
            "peer inline-flex size-(--checkbox-size) shrink-0 items-center justify-center rounded-(--checkbox-radius)",
            "border-2 border-(color:--checkbox-border) bg-surface-default cursor-pointer",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(color:--checkbox-focus-ring)",
            "data-[state=checked]:bg-(--checkbox-bg-checked) data-[state=checked]:border-(color:--checkbox-bg-checked)",
            "data-[state=indeterminate]:bg-(--checkbox-bg-checked) data-[state=indeterminate]:border-(color:--checkbox-bg-checked)",
            "disabled:cursor-not-allowed disabled:border-line-default disabled:bg-action-disabled",
          )}
          {...props}
        >
          <RadixCheckbox.Indicator className="group text-(color:--checkbox-fg-checked)">
            <Check className="size-icon-sm group-data-[state=indeterminate]:hidden" strokeWidth={3} aria-hidden="true" />
            <Minus className="hidden size-icon-sm group-data-[state=indeterminate]:block" strokeWidth={3} aria-hidden="true" />
          </RadixCheckbox.Indicator>
        </RadixCheckbox.Root>
      </div>
      <div className="flex flex-col gap-stack-xs">
        <Label.Root htmlFor={boxId} className="text-label text-content-default cursor-pointer peer-disabled:text-content-disabled">
          {label}
        </Label.Root>
        {description && (
          <p id={descId} className="text-body-sm text-content-muted">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
