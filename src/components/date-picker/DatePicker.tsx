import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { Dialog, Label } from "radix-ui";
import { CalendarDays } from "lucide-react";
import { cn } from "../../lib/cn";
import { defineTextos, formatos, useIdioma, useTextos, type Idioma } from "../../i18n";

const textos = defineTextos({
  es: {
    meses: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"],
    placeholder: "Elegir fecha",
    obligatorio: " (obligatorio)",
    cancelar: "Cancelar",
    ok: "OK",
    dia: "Día",
    mes: "Mes",
    ano: "Año",
  },
  en: {
    meses: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    placeholder: "Choose a date",
    obligatorio: " (required)",
    cancelar: "Cancel",
    ok: "Done",
    dia: "Day",
    mes: "Month",
    ano: "Year",
  },
});

/** Fecha en formato ISO (AAAA-MM-DD), el mismo que usa un input type="date". */
type Iso = string;
interface Parts {
  day: number;
  month: number; // 1-12
  year: number;
}

const pad = (n: number) => String(n).padStart(2, "0");
const toIso = ({ day, month, year }: Parts): Iso => `${year}-${pad(month)}-${pad(day)}`;
const daysIn = (month: number, year: number) => new Date(year, month, 0).getDate();
function parse(iso: Iso | undefined): Parts | null {
  const m = iso?.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return m ? { year: Number(m[1]), month: Number(m[2]), day: Number(m[3]) } : null;
}
function today(): Parts {
  const d = new Date();
  return { day: d.getDate(), month: d.getMonth() + 1, year: d.getFullYear() };
}
/** «12 mar 2025» («Mar 12, 2025» en inglés), como lo enseña iOS en un campo de fecha compacto. */
export function formatDate(iso: Iso | undefined, idioma: Idioma = "es"): string {
  return parse(iso) ? formatos(idioma).fecha(iso as Iso) : "";
}

export interface DatePickerProps {
  /** Etiqueta visible. Obligatoria. */
  label: string;
  /** Fecha elegida, en ISO (AAAA-MM-DD). Controlado. */
  value?: Iso;
  /** Fecha inicial si no se controla. */
  defaultValue?: Iso;
  /** Se llama al pulsar OK con la fecha nueva, en ISO. */
  onValueChange?: (value: Iso) => void;
  /** Texto del campo cuando no hay fecha. Por defecto, «Elegir fecha» («Choose a date» en inglés). */
  placeholder?: string;
  /** Título de la hoja con las ruedas. Por defecto, la etiqueta. */
  sheetTitle?: string;
  /** Primer año de la rueda. Por defecto, hace 15 años. */
  minYear?: number;
  /** Último año de la rueda. Por defecto, el año actual. */
  maxYear?: number;
  /** Texto de ayuda bajo el campo. */
  hint?: string;
  /** Mensaje de error. Sustituye a la ayuda. */
  error?: string;
  required?: boolean;
  disabled?: boolean;
  id?: string;
  /** Dónde se monta la hoja. Por defecto, el body. En Storybook, la pantalla del marco de iPhone. */
  container?: HTMLElement | null;
  className?: string;
}

/**
 * Campo de fecha con el selector de ruedas de iOS (como UIDatePicker): al tocarlo sube una hoja
 * con tres ruedas (día, mes y año), Cancelar y OK. Sustituye al calendario del navegador.
 */
export function DatePicker({
  label,
  value,
  defaultValue,
  onValueChange,
  placeholder,
  sheetTitle,
  minYear,
  maxYear,
  hint,
  error,
  required,
  disabled,
  id,
  container,
  className,
}: DatePickerProps) {
  const t = useTextos(textos);
  const idioma = useIdioma();
  const autoId = useId();
  const fieldId = id ?? autoId;
  const messageId = `${fieldId}-message`;
  const message = error ?? hint;

  const [internal, setInternal] = useState<Iso | undefined>(defaultValue);
  const current = value ?? internal;
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<Parts>(() => parse(current) ?? today());

  const last = maxYear ?? today().year;
  const first = minYear ?? last - 15;

  const abrir = (next: boolean) => {
    if (next) setDraft(parse(current) ?? today());
    setOpen(next);
  };
  const confirmar = () => {
    const iso = toIso(draft);
    if (value === undefined) setInternal(iso);
    onValueChange?.(iso);
    setOpen(false);
  };
  const cambiar = (patch: Partial<Parts>) =>
    setDraft((d) => {
      const n = { ...d, ...patch };
      return { ...n, day: Math.min(n.day, daysIn(n.month, n.year)) };
    });

  const days = useMemo(() => Array.from({ length: daysIn(draft.month, draft.year) }, (_, i) => ({ value: i + 1, label: String(i + 1) })), [draft.month, draft.year]);
  const months = useMemo(() => t.meses.map((m, i) => ({ value: i + 1, label: m })), [t]);
  const years = useMemo(() => Array.from({ length: last - first + 1 }, (_, i) => ({ value: first + i, label: String(first + i) })), [first, last]);

  const textButton = cn(
    "inline-flex h-(--date-picker-button-size) min-w-(--date-picker-button-size) items-center justify-center rounded-(--date-picker-field-radius) cursor-pointer",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(color:--date-picker-focus-ring)",
  );

  return (
    <div className={cn("flex flex-col gap-(--date-picker-gap)", className)}>
      <Label.Root htmlFor={fieldId} className="text-label-sm text-(color:--date-picker-label)">
        {label}
        {required && <span aria-hidden="true"> *</span>}
        {/* Un botón no admite aria-required: el lector de pantalla lo oye en la etiqueta. */}
        {required && <span className="sr-only">{t.obligatorio}</span>}
      </Label.Root>
      <Dialog.Root open={open} onOpenChange={abrir}>
        <Dialog.Trigger
          id={fieldId}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={message ? messageId : undefined}
          className={cn(
            "flex h-(--date-picker-field-height) w-full items-center justify-between gap-(--date-picker-gap) px-(--date-picker-field-padding-x) rounded-(--date-picker-field-radius) cursor-pointer",
            "border border-(color:--date-picker-border) bg-(--date-picker-field-bg) text-body text-start",
            "focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-(color:--date-picker-focus-ring)",
            "aria-invalid:border-(color:--date-picker-border-error)",
            "disabled:bg-(--date-picker-field-bg-disabled) disabled:cursor-not-allowed",
          )}
        >
          <span className={current ? "text-(color:--date-picker-field-fg)" : "text-(color:--date-picker-placeholder)"}>{current ? formatDate(current, idioma) : (placeholder ?? t.placeholder)}</span>
          <CalendarDays aria-hidden="true" className="size-(--date-picker-icon-size) shrink-0 text-(color:--date-picker-icon)" />
        </Dialog.Trigger>
        <Dialog.Portal container={container ?? undefined}>
          <Dialog.Overlay className="fixed inset-none z-40 bg-(--date-picker-scrim) opacity-(--opacity-scrim) animate-fade-in" />
          <Dialog.Content
            aria-describedby={undefined}
            className={cn(
              "fixed inset-x-none bottom-none z-50 mx-auto flex w-full max-w-(--date-picker-sheet-max-width) flex-col",
              "rounded-t-(--date-picker-sheet-radius) bg-(--date-picker-sheet-bg) shadow-(--date-picker-sheet-shadow)",
              "px-(--date-picker-sheet-padding) pb-safe-bottom animate-sheet-in focus:outline-none",
            )}
          >
            <div className="flex items-center justify-between pt-(--date-picker-gap)">
              <Dialog.Close className={cn(textButton, "text-body text-(color:--date-picker-cancel-fg)")}>{t.cancelar}</Dialog.Close>
              <Dialog.Title className="text-title-sm text-(color:--date-picker-title-fg)">{sheetTitle ?? label}</Dialog.Title>
              <button type="button" onClick={confirmar} className={cn(textButton, "text-title-sm text-(color:--date-picker-confirm-fg)")}>
                {t.ok}
              </button>
            </div>
            <div className="relative flex py-(--date-picker-sheet-padding)">
              {/* Franja de la fila elegida, detrás de las tres ruedas. */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-none inset-y-none flex flex-col justify-center">
                <div className="h-(--date-picker-row-height) rounded-(--date-picker-band-radius) bg-(--date-picker-band-bg)" />
              </div>
              {/* Orden de las ruedas como en iOS: día, mes, año en español; mes, día, año en inglés (EE. UU.). */}
              {idioma === "en" ? (
                <>
                  <Wheel label={t.mes} items={months} value={draft.month} onChange={(month) => cambiar({ month })} wide align="end" />
                  <Wheel label={t.dia} items={days} value={draft.day} onChange={(day) => cambiar({ day })} />
                </>
              ) : (
                <>
                  <Wheel label={t.dia} items={days} value={draft.day} onChange={(day) => cambiar({ day })} align="end" />
                  <Wheel label={t.mes} items={months} value={draft.month} onChange={(month) => cambiar({ month })} wide />
                </>
              )}
              <Wheel label={t.ano} items={years} value={draft.year} onChange={(year) => cambiar({ year })} align="start" />
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
      {message && (
        <p id={messageId} className={cn("text-body-sm", error ? "text-(color:--date-picker-error)" : "text-(color:--date-picker-hint)")}>
          {message}
        </p>
      )}
    </div>
  );
}

interface WheelProps {
  label: string;
  items: { value: number; label: string }[];
  value: number;
  onChange: (value: number) => void;
  align?: "start" | "center" | "end";
  wide?: boolean;
}

/** Una rueda: lista con scroll que encaja cada fila en la franja central. Se maneja con el dedo, la rueda del ratón o las flechas. */
function Wheel({ label, items, value, onChange, align = "center", wide = false }: WheelProps) {
  const listId = useId();
  const scroller = useRef<HTMLDivElement>(null);
  const settle = useRef<ReturnType<typeof setTimeout>>(undefined);
  const index = Math.max(0, items.findIndex((i) => i.value === value));

  const rowHeight = () => (scroller.current?.querySelector<HTMLElement>("[role=option]")?.offsetHeight ?? 1);
  const scrollToIndex = (i: number, smooth: boolean) => scroller.current?.scrollTo({ top: i * rowHeight(), behavior: smooth ? "smooth" : "instant" });

  // Al abrir, la rueda empieza en el valor actual sin animación.
  useLayoutEffect(() => {
    scrollToIndex(index, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // Si el valor cambia desde fuera (por ejemplo, el día 31 pasa a 30 al cambiar de mes), la rueda lo sigue.
  useEffect(() => {
    const el = scroller.current;
    if (el && Math.round(el.scrollTop / rowHeight()) !== index) scrollToIndex(index, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);
  useEffect(() => () => clearTimeout(settle.current), []);

  const onScroll = () => {
    clearTimeout(settle.current);
    settle.current = setTimeout(() => {
      const el = scroller.current;
      if (!el) return;
      const i = Math.min(items.length - 1, Math.max(0, Math.round(el.scrollTop / rowHeight())));
      if (items[i].value !== value) onChange(items[i].value);
    }, 120);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const step = { ArrowUp: -1, ArrowDown: 1, PageUp: -5, PageDown: 5 }[e.key];
    let next = step === undefined ? undefined : Math.min(items.length - 1, Math.max(0, index + step));
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = items.length - 1;
    if (next === undefined) return;
    e.preventDefault();
    onChange(items[next].value);
  };

  const justify = { start: "justify-start", center: "justify-center", end: "justify-end" }[align];

  return (
    <div className={cn("relative", wide ? "flex-2" : "flex-1")}>
      {/* Cinco filas invisibles dan el alto de la rueda; la lista con scroll va encima. */}
      <div aria-hidden="true" className="invisible flex flex-col">
        {[0, 1, 2, 3, 4].map((n) => (
          <span key={n} className="h-(--date-picker-row-height)" />
        ))}
      </div>
      <div
        ref={scroller}
        role="listbox"
        aria-label={label}
        aria-activedescendant={`${listId}-${index}`}
        tabIndex={0}
        onScroll={onScroll}
        onKeyDown={onKeyDown}
        className={cn(
          "absolute inset-none snap-y snap-mandatory overflow-y-scroll overscroll-contain rounded-(--date-picker-band-radius) scrollbar-none",
          "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(color:--date-picker-focus-ring)",
        )}
      >
        <span aria-hidden="true" className="block h-(--date-picker-row-height)" />
        <span aria-hidden="true" className="block h-(--date-picker-row-height)" />
        {items.map((item, i) => (
          <div
            key={item.value}
            id={`${listId}-${i}`}
            role="option"
            aria-selected={i === index}
            onClick={() => {
              onChange(item.value);
              scrollToIndex(i, true);
            }}
            className={cn(
              "flex h-(--date-picker-row-height) snap-center items-center px-(--date-picker-field-padding-x) cursor-pointer select-none",
              justify,
              i === index ? "text-title-md text-(color:--date-picker-item-fg)" : "text-body text-(color:--date-picker-item-muted-fg)",
            )}
          >
            {item.label}
          </div>
        ))}
        <span aria-hidden="true" className="block h-(--date-picker-row-height)" />
        <span aria-hidden="true" className="block h-(--date-picker-row-height)" />
      </div>
    </div>
  );
}
