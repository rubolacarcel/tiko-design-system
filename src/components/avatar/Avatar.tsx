import { Avatar as RadixAvatar } from "radix-ui";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/cn";

const box = cva(
  "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-(--avatar-radius) border border-(color:--avatar-border) select-none",
  {
    variants: {
      size: {
        sm: "size-(--avatar-size-sm) text-caption",
        md: "size-(--avatar-size-md) text-label",
        lg: "size-(--avatar-size-lg) text-title-md",
        xl: "size-(--avatar-size-xl) text-title-lg",
      },
    },
    defaultVariants: { size: "md" },
  },
);

export type AvatarSize = "sm" | "md" | "lg" | "xl";

export interface AvatarProps {
  /** Nombre de la persona. Es el texto alternativo y la base de las iniciales («Lucía Martín» → «LM»). */
  name: string;
  /** URL de la foto. Si falta o no carga, se muestran las iniciales. */
  src?: string;
  /** Tamaño: sm en filas densas, md en filas de cuenta, lg en tarjetas, xl en la cabecera del perfil. */
  size?: AvatarSize;
  /** Ponlo a true si el nombre ya aparece como texto al lado: el avatar se oculta a lectores de pantalla. */
  decorative?: boolean;
  className?: string;
}

const initials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

/** Foto o iniciales de una persona, en círculo (como en Contactos de iOS). */
export function Avatar({ name, src, size, decorative = false, className }: AvatarProps) {
  return (
    <RadixAvatar.Root
      className={cn(box({ size }), className)}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : name}
      aria-hidden={decorative || undefined}
    >
      {src && <RadixAvatar.Image src={src} alt="" className="size-full object-cover" />}
      <RadixAvatar.Fallback
        delayMs={src ? 400 : 0}
        className="flex size-full items-center justify-center bg-(--avatar-bg) text-(color:--avatar-fg)"
      >
        {initials(name)}
      </RadixAvatar.Fallback>
    </RadixAvatar.Root>
  );
}
