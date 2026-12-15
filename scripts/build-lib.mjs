// Compila el sistema como librería en dist/ (lo usa /design-sync para llevarlo a Claude Design).
//   dist/index.js     componentes (ESM; React, Radix y lucide-react quedan fuera)
//   dist/index.d.ts   tipos de las props (Claude Design los lee como contrato de la API)
//   dist/tiko.css     estilos compilados: tokens, modo oscuro y todas las utilidades semánticas
// Ejecuta: npm run build. dist/ es generado: no se edita ni se sube al repositorio.
import { execSync } from "node:child_process";
import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const DIST = join(ROOT, "dist");
const run = (cmd) => execSync(cmd, { cwd: ROOT, stdio: "inherit" });

rmSync(DIST, { recursive: true, force: true });
mkdirSync(DIST, { recursive: true });

run("npx --no-install vite build -c vite.lib.config.ts --logLevel warn");
run("npx --no-install tsc -p tsconfig.lib.json");

// Lista segura de utilidades. Tailwind solo genera las clases que encuentra en el código, pero quien
// diseña en Claude Design escribe pantallas nuevas: necesita TODAS las utilidades semánticas en el CSS.
// Se derivan de los tokens del tema (tokens.css), así que crecen solas al añadir un token.
const tokensCss = readFileSync(join(ROOT, "src/styles/tokens.css"), "utf8");
const theme = tokensCss.slice(tokensCss.indexOf("@theme"), tokensCss.indexOf("\n}", tokensCss.indexOf("@theme")));
const names = (prefix) =>
  [...theme.matchAll(new RegExp(`--${prefix}-([a-z0-9-]+?):`, "g"))].map((m) => m[1]).filter((n) => !n.includes("--"));
const uniq = (list) => [...new Set(list)];

const groups = {
  "{bg,text,border,border-t,border-b,outline,fill,stroke}": names("color"),
  "{p,px,py,pt,pb,pl,pr,m,mx,my,mt,mb,ml,mr,-mt,-mb,gap,gap-x,gap-y,space-y,space-x,h,w,size,min-h,min-w,max-h,max-w,inset,inset-x,inset-y,top,bottom,left,right}":
    names("spacing"),
  "{rounded,rounded-t,rounded-b,rounded-l,rounded-r}": names("radius"),
  text: names("text"),
  shadow: names("shadow"),
  "{backdrop-blur,blur}": names("blur"),
  font: names("font"),
};
const inline = Object.entries(groups)
  .filter(([, list]) => list.length)
  .map(([prefix, list]) => `@source inline("${prefix}-{${uniq(list).join(",")}}");`);

// Utilidades de maquetación que no dependen de tokens (flex, grid, posición, desbordamiento...).
const layout = [
  "flex", "inline-flex", "grid", "block", "inline-block", "hidden", "contents",
  "flex-{row,col,row-reverse,col-reverse,wrap,nowrap,1,auto,none}", "grow", "shrink", "shrink-0", "grow-0",
  "items-{start,center,end,stretch,baseline}", "justify-{start,center,end,between,around,evenly}",
  "self-{start,center,end,stretch}", "content-{start,center,end,between}", "place-items-center",
  "grid-cols-{1,2,3,4,5,6}", "col-span-{1,2,3,4,full}", "grid-rows-{1,2,3}",
  "{relative,absolute,fixed,sticky,static}", "{w,h,min-h,min-w,max-w,max-h}-{full,screen,fit,min,max,auto}",
  "size-full", "inset-0", "{top,bottom,left,right}-0", "z-{0,10,20,30,40,50}",
  "overflow-{hidden,auto,scroll,visible}", "overflow-{x,y}-{hidden,auto,scroll}",
  "text-{left,center,right}", "truncate", "line-clamp-{1,2,3}", "whitespace-{nowrap,normal,pre-line}",
  "break-words", "uppercase", "lowercase", "capitalize", "tabular-nums", "underline", "no-underline",
  "border", "border-{0,2,t,b,l,r}", "outline-2", "outline-offset-2", "rounded-full", "rounded-none",
  "object-{cover,contain}", "aspect-{square,video}", "pointer-events-none", "select-none", "cursor-pointer",
  "sr-only", "isolate", "pt-safe-top", "pb-safe-bottom", "px-safe", "scrollbar-none",
  "animate-{spin,sheet-in,fade-in}", "transition", "transition-colors",
];
const css = [
  "/* ARCHIVO GENERADO por scripts/build-lib.mjs. Punto de entrada CSS de dist/tiko.css. */",
  '@import "../src/styles/global.css";',
  '@source "../src";',
  ...inline,
  ...layout.map((u) => `@source inline("${u}");`),
  "",
].join("\n");
writeFileSync(join(DIST, "tiko.src.css"), css);
run("npx --no-install @tailwindcss/cli -i dist/tiko.src.css -o dist/tiko.css");
rmSync(join(DIST, "tiko.src.css"));

// Fuente Inter (respaldo de SF Pro fuera de Apple): el CSS la pide en ./files/, así que se copia al lado.
const fonts = join(ROOT, "node_modules/@fontsource-variable/inter/files");
mkdirSync(join(DIST, "files"), { recursive: true });
for (const [, file] of readFileSync(join(DIST, "tiko.css"), "utf8").matchAll(/url\(\.\/files\/([^)]+)\)/g)) {
  copyFileSync(join(fonts, file), join(DIST, "files", file));
}
console.log("✓ Librería en dist/: index.js, index.d.ts y tiko.css");
