// Idioma de la interfaz (ADR 0008). Los textos nunca se escriben sueltos en una pantalla o un componente:
// viven en un diccionario { es, en } y se leen con useTextos(). Fechas y precios se formatean con useFormato().
import { createContext, useContext, useMemo, type ReactNode } from "react";

/** Idiomas de Tiko. El español es el idioma de origen; el inglés, la traducción para enseñar el caso fuera de España. */
export type Idioma = "es" | "en";
export const IDIOMAS: readonly Idioma[] = ["es", "en"];

/** Configuración regional de cada idioma, para Intl (fechas, números y moneda). La moneda es siempre el euro. */
export const LOCALES: Record<Idioma, string> = { es: "es-ES", en: "en-US" };

/** Un texto por idioma. El inglés tiene que tener exactamente la misma forma que el español. */
export interface Textos<T> {
  es: T;
  en: NoInfer<T>;
}

/** Declara un diccionario. TypeScript avisa si al inglés le falta (o le sobra) una clave. */
export function defineTextos<T>(textos: Textos<T>): Textos<T> {
  return textos;
}

const IdiomaContext = createContext<Idioma>("es");

/** Fija el idioma de todo lo que hay dentro. Sin él, todo sale en español. */
export function IdiomaProvider({ idioma, children }: { idioma: Idioma; children: ReactNode }) {
  return <IdiomaContext.Provider value={idioma}>{children}</IdiomaContext.Provider>;
}

/** Idioma actual. */
export function useIdioma(): Idioma {
  return useContext(IdiomaContext);
}

/** Los textos del idioma actual. */
export function useTextos<T>(textos: Textos<T>): T {
  return textos[useIdioma()];
}

const parseIso = (iso: string) => {
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return m ? new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]))) : null;
};

/** Formatos de un idioma. Se puede usar fuera de React (por ejemplo, en un enlace mailto). */
export function formatos(idioma: Idioma) {
  const locale = LOCALES[idioma];
  const fecha = new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  const mesAno = new Intl.DateTimeFormat(locale, { month: "short", year: "numeric", timeZone: "UTC" });
  const moneda = new Intl.NumberFormat(locale, { style: "currency", currency: "EUR" });
  const numero = new Intl.NumberFormat(locale);
  return {
    idioma,
    locale,
    /** Fecha ISO (AAAA-MM-DD) → «12 mar 2025» / «Mar 12, 2025». */
    fecha: (iso: string) => {
      const d = parseIso(iso);
      return d ? fecha.format(d) : iso;
    },
    /** Fecha ISO → «mar 2028» / «Mar 2028». */
    mesAno: (iso: string) => {
      const d = parseIso(iso);
      return d ? mesAno.format(d) : iso;
    },
    /** Importe en euros → «449,99 €» / «€449.99». */
    precio: (euros: number) => moneda.format(euros),
    /** Número con los separadores del idioma → «12.400» / «12,400». */
    numero: (n: number) => numero.format(n),
  };
}

export type Formatos = ReturnType<typeof formatos>;

/** Formatos del idioma actual: fechas, precios y números. */
export function useFormato(): Formatos {
  const idioma = useIdioma();
  return useMemo(() => formatos(idioma), [idioma]);
}
