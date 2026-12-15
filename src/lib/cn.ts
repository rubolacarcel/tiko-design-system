import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";
import tokens from "../tokens/tokens.json";

// tailwind-merge no conoce nuestros tokens. Sin esto confundiría text-body (tamaño)
// con text-content-default (color) y borraría uno de los dos.
const typography = tokens.filter((t) => t.path.startsWith("typography.")).map((t) => t.path.split(".")[1]);

const twMerge = extendTailwindMerge({
  extend: { theme: { text: typography } },
});

/** Une clases y resuelve conflictos de Tailwind (la última gana). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
