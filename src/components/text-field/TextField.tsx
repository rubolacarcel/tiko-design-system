import { forwardRef, useId, type InputHTMLAttributes } from "react";
import { Label } from "radix-ui";
import { cn } from "../../lib/cn";

export interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** Etiqueta visible. Obligatoria: el placeholder no sustituye a la etiqueta. */
  label: string;
  /** Texto de ayuda bajo el campo. */
  hint?: string;
  /** Mensaje de error. Si existe, el campo pasa a estado de error y sustituye a la ayuda. */
  error?: string;
}

/** Campo de texto de una línea con etiqueta, ayuda y error. */
export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { label, hint, error, required, disabled, id, className, ...props },
  ref,
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const messageId = `${inputId}-message`;
  const message = error ?? hint;

  return (
    <div className={cn("flex flex-col gap-(--text-field-gap)", className)}>
      <Label.Root htmlFor={inputId} className="text-label-sm text-(color:--text-field-label)">
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </Label.Root>
      <input
        ref={ref}
        id={inputId}
        required={required}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={message ? messageId : undefined}
        className={cn(
          "h-(--text-field-height) w-full px-(--text-field-padding-x) rounded-(--text-field-radius)",
          "border border-(color:--text-field-border) bg-(--text-field-bg)",
          "text-body text-(color:--text-field-fg) placeholder:text-(color:--text-field-placeholder)",
          "transition-colors duration-(--motion-duration-fast) ease-standard",
          "focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-(color:--text-field-border-focus)",
          "aria-invalid:border-(color:--text-field-border-error) aria-invalid:focus-visible:outline-(color:--text-field-border-error)",
          "disabled:bg-(--text-field-bg-disabled) disabled:cursor-not-allowed",
        )}
        {...props}
      />
      {message && (
        <p id={messageId} className={cn("text-body-sm", error ? "text-(color:--text-field-error)" : "text-(color:--text-field-hint)")}>
          {message}
        </p>
      )}
    </div>
  );
});
