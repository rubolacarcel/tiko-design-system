// Marco de iPhone para ver pantallas en Storybook como en el móvil. Es material de documentación,
// no un componente del sistema: por eso vive en foundations/ y usa medidas fijas del dispositivo.
// Simula un iPhone 16 (393 × 852 pt, Dynamic Island) y fija las zonas seguras que en el móvil da env().
import { useState, type CSSProperties, type ReactNode } from "react";
import { BatteryFull, Signal, Wifi } from "lucide-react";

const DEVICE = { width: 393, height: 852, safeTop: 59, safeBottom: 34 };

/**
 * children puede ser una función que recibe la pantalla del iPhone: pásala como `container`
 * a BottomSheet o ActionSheet para que se abran dentro del marco y no en toda la ventana.
 */
export function IPhoneFrame({
  children,
  statusBar = "auto",
}: {
  children: ReactNode | ((screen: HTMLElement | null) => ReactNode);
  /** "light" pinta la barra de estado y el indicador de inicio en blanco (pantallas oscuras como la cámara). */
  statusBar?: "auto" | "light";
}) {
  const light = statusBar === "light";
  const [screen, setScreen] = useState<HTMLElement | null>(null);
  const frame: CSSProperties = {
    width: DEVICE.width,
    flexShrink: 0,
    height: DEVICE.height,
    borderRadius: 55,
    boxShadow: "0 0 0 11px #1c1c1e, 0 0 0 13px #3a3a3c, 0 24px 60px 8px rgb(0 0 0 / 0.25)",
    // El transform hace que los elementos fijos (hojas, velos) se coloquen dentro del marco.
    transform: "translateZ(0)",
    ["--safe-area-top" as string]: `${DEVICE.safeTop}px`,
    ["--safe-area-bottom" as string]: `${DEVICE.safeBottom}px`,
  };
  return (
    <div className="flex min-w-max justify-center p-inset-xl">
      <div ref={setScreen} className="relative flex flex-col overflow-hidden bg-surface-subtle text-content-default" style={frame}>
        {typeof children === "function" ? children(screen) : children}
        {/* Barra de estado y Dynamic Island, por encima de la app. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-60 flex items-center justify-between text-title-sm"
          style={{ top: 0, left: 0, right: 0, height: DEVICE.safeTop, padding: "4px 34px 0 50px", color: light ? "#fff" : undefined }}
        >
          <span>9:41</span>
          <span className="flex items-center gap-inline-xs">
            <Signal size={17} strokeWidth={2.5} />
            <Wifi size={17} strokeWidth={2.5} />
            <BatteryFull size={25} strokeWidth={1.75} />
          </span>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-60 left-1/2 -translate-x-1/2"
          style={{ top: 11, width: 126, height: 37, borderRadius: 999, background: "#000" }}
        />
        {/* Indicador de inicio. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-60 left-1/2 -translate-x-1/2 bg-content-default"
          style={{ bottom: 8, width: 140, height: 5, borderRadius: 999, background: light ? "#fff" : undefined }}
        />
      </div>
    </div>
  );
}
