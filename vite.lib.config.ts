// Compila la librería (dist/) para Claude Design (/design-sync) u otros proyectos.
// No afecta a Storybook, que usa vite.config.ts. Ejecuta: npm run build.
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import pkg from "./package.json" with { type: "json" };

const deps = Object.keys(pkg.dependencies);

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: "dist",
    emptyOutDir: false,
    sourcemap: true,
    lib: { entry: "src/index.ts", formats: ["es"], fileName: () => "index.js" },
    rollupOptions: {
      // Las dependencias (React, Radix, lucide...) no se meten en el paquete: las aporta quien lo usa.
      external: (id) => deps.some((d) => id === d || id.startsWith(`${d}/`)),
    },
  },
});
