import { Avatar } from "radix-ui";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/cn";

const box = cva(
  "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-(--brand-logo-radius) border border-(color:--brand-logo-border)",
  {
    variants: {
      size: {
        sm: "size-(--brand-logo-size-sm)",
        md: "size-(--brand-logo-size-md)",
        lg: "size-(--brand-logo-size-lg)",
      },
    },
    defaultVariants: { size: "md" },
  },
);

export type BrandLogoSize = "sm" | "md" | "lg";

export interface BrandLogoProps {
  /** Nombre de la marca (Allianz, Amazon, El Corte Inglés). Es el texto alternativo y la base de las iniciales. */
  name: string;
  /** URL de la imagen del logo. Si falta o no carga, se muestran las iniciales. */
  src?: string;
  /** Tamaño de la placa. */
  size?: BrandLogoSize;
  /** Ponlo a true si el nombre de la marca ya aparece como texto al lado: el logo se oculta a lectores de pantalla. */
  decorative?: boolean;
  className?: string;
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter((w) => /^[\p{Lu}\d]/u.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("") || name.slice(0, 1).toUpperCase();

/** Logo de una marca (aseguradora, tienda, fabricante) sobre una placa clara. Deja claro con quién es una oferta. */
export function BrandLogo({ name, src, size, decorative = false, className }: BrandLogoProps) {
  return (
    <Avatar.Root
      className={cn(box({ size }), className)}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : name}
      aria-hidden={decorative || undefined}
    >
      {src && (
        <Avatar.Image
          src={src}
          alt=""
          className="size-full bg-(--brand-logo-bg) p-(--brand-logo-padding) object-contain"
        />
      )}
      <Avatar.Fallback
        delayMs={src ? 400 : 0}
        className="flex size-full items-center justify-center bg-(--brand-logo-fallback-bg) text-label-sm text-(color:--brand-logo-fallback-fg)"
      >
        {initials(name)}
      </Avatar.Fallback>
    </Avatar.Root>
  );
}
