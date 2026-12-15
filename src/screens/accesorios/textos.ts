// Textos de la pantalla 6 (accesorios recomendados), en español y en inglés. Precios en euros.
import { defineTextos } from "../../index";

export type Categoria = "mandos" | "audio" | "almacenamiento";
type Accesorio = { categoria: Categoria; nombre: string; marca: string; tienda: string; precio: number; destacado?: string };

export const textos = defineTextos({
  es: {
    titulo: "Accesorios",
    volver: "PS5",
    intro: "Elegidos para tu PlayStation 5 Slim.",
    tipo: "Tipo de accesorio",
    categorias: { mandos: "Mandos", audio: "Audio", almacenamiento: "Memoria" } as Record<Categoria, string>,
    verEn: (tienda: string) => `Ver en ${tienda}`,
    accesorios: [
      { categoria: "mandos", nombre: "Mando DualSense", marca: "Sony", tienda: "Amazon", precio: 64.99, destacado: "El más vendido" },
      { categoria: "mandos", nombre: "Estación de carga DualSense", marca: "Sony", tienda: "MediaMarkt", precio: 29.99 },
      { categoria: "audio", nombre: "Auriculares Pulse 3D", marca: "Sony", tienda: "Fnac", precio: 99.99 },
      { categoria: "audio", nombre: "Arctis Nova 7P", marca: "SteelSeries", tienda: "Amazon", precio: 179.99 },
      { categoria: "almacenamiento", nombre: "SSD 990 PRO 2 TB", marca: "Samsung", tienda: "PcComponentes", precio: 169.99, destacado: "Compatible con PS5" },
    ] as Accesorio[],
  },
  en: {
    titulo: "Accessories",
    volver: "PS5",
    intro: "Picked for your PlayStation 5 Slim.",
    tipo: "Accessory type",
    categorias: { mandos: "Controllers", audio: "Audio", almacenamiento: "Storage" },
    verEn: (tienda: string) => `View at ${tienda}`,
    accesorios: [
      { categoria: "mandos", nombre: "DualSense controller", marca: "Sony", tienda: "Amazon", precio: 64.99, destacado: "Best seller" },
      { categoria: "mandos", nombre: "DualSense charging station", marca: "Sony", tienda: "MediaMarkt", precio: 29.99 },
      { categoria: "audio", nombre: "Pulse 3D headset", marca: "Sony", tienda: "Fnac", precio: 99.99 },
      { categoria: "audio", nombre: "Arctis Nova 7P", marca: "SteelSeries", tienda: "Amazon", precio: 179.99 },
      { categoria: "almacenamiento", nombre: "990 PRO 2 TB SSD", marca: "Samsung", tienda: "PcComponentes", precio: 169.99, destacado: "PS5 compatible" },
    ],
  },
});
