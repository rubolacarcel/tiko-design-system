import { forwardRef, useState, type ChangeEvent, type InputHTMLAttributes } from "react";
import { Search, XCircle } from "lucide-react";
import { cn } from "../../lib/cn";
import { defineTextos, useTextos } from "../../i18n";

const textos = defineTextos({
  es: { placeholder: "Buscar", clear: "Borrar búsqueda" },
  en: { placeholder: "Search", clear: "Clear search" },
});

export interface SearchFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  /** Qué se busca, para lectores de pantalla. El buscador de iOS no tiene etiqueta visible. */
  label: string;
  /** Se llama al pulsar el botón de borrar, después de vaciar el campo. */
  onClear?: () => void;
}

/** Buscador de iOS: campo gris con lupa y botón para borrar. */
export const SearchField = forwardRef<HTMLInputElement, SearchFieldProps>(function SearchField(
  { label, onClear, placeholder, value, defaultValue, onChange, className, ...props },
  ref,
) {
  const t = useTextos(textos);
  const controlled = value !== undefined;
  const [inner, setInner] = useState(String(defaultValue ?? ""));
  const current = controlled ? String(value) : inner;

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (!controlled) setInner(e.target.value);
    onChange?.(e);
  };

  return (
    <div
      role="search"
      className={cn(
        "flex h-(--search-field-height) items-center gap-(--search-field-gap) px-(--search-field-padding-x)",
        "rounded-(--search-field-radius) bg-(--search-field-bg)",
        "focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-(color:--search-field-focus-ring)",
        className,
      )}
    >
      <Search aria-hidden="true" className="size-(--search-field-icon-size) shrink-0 text-(color:--search-field-placeholder)" />
      <input
        ref={ref}
        type="search"
        aria-label={label}
        placeholder={placeholder ?? t.placeholder}
        value={current}
        onChange={handleChange}
        className={cn(
          "min-w-none flex-1 bg-transparent text-body text-(color:--search-field-fg) outline-none",
          "placeholder:text-(color:--search-field-placeholder) [&::-webkit-search-cancel-button]:appearance-none",
        )}
        {...props}
      />
      {current && (
        <button
          type="button"
          aria-label={t.clear}
          onClick={() => {
            if (!controlled) setInner("");
            onClear?.();
          }}
          className="-me-(--search-field-padding-x) inline-flex size-(--search-field-height) shrink-0 items-center justify-center text-(color:--search-field-clear-fg) cursor-pointer"
        >
          <XCircle aria-hidden="true" className="size-(--search-field-icon-size)" />
        </button>
      )}
    </div>
  );
});
