import { useId } from "react";
import { Switch as RadixSwitch, Label } from "radix-ui";
import { cn } from "../../lib/cn";

export interface SwitchProps {
  /** Etiqueta visible que dice qué se activa. */
  label: string;
  /** Texto secundario bajo la etiqueta. */
  description?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  name?: string;
  id?: string;
  className?: string;
}

/** Interruptor para un ajuste que se aplica al instante (sin botón de guardar). */
export function Switch({ label, description, id, className, ...props }: SwitchProps) {
  const autoId = useId();
  const switchId = id ?? autoId;
  const descId = description ? `${switchId}-description` : undefined;

  return (
    <div className={cn("flex items-center justify-between gap-(--switch-gap) min-h-touch-min py-inset-sm", className)}>
      <div className="flex flex-col gap-stack-xs">
        <Label.Root htmlFor={switchId} className="text-body text-content-default cursor-pointer">
          {label}
        </Label.Root>
        {description && (
          <p id={descId} className="text-body-sm text-content-muted">
            {description}
          </p>
        )}
      </div>
      <RadixSwitch.Root
        id={switchId}
        aria-describedby={descId}
        className={cn(
          "inline-flex shrink-0 items-center cursor-pointer",
          "w-(--switch-track-width) h-(--switch-track-height) rounded-(--switch-radius) border-2 border-transparent",
          "bg-(--switch-track-bg-off) data-[state=checked]:bg-(--switch-track-bg-on)",
          "transition-colors duration-(--switch-duration) ease-standard",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(color:--switch-focus-ring)",
          "disabled:cursor-not-allowed disabled:opacity-(--opacity-scrim)",
        )}
        {...props}
      >
        <RadixSwitch.Thumb
          className={cn(
            "block h-(--switch-thumb-size) w-(--switch-thumb-width) rounded-(--switch-radius) bg-(--switch-thumb-bg) shadow-raised",
            "transition-transform duration-(--switch-duration) ease-standard",
            "data-[state=checked]:translate-x-(--switch-thumb-travel)",
          )}
        />
      </RadixSwitch.Root>
    </div>
  );
}
