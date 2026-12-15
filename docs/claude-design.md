# Usar el sistema en Claude Design

Guía para personas. Cómo llevar el Tiko Design System a Claude Design y mantenerlo al día. La decisión está en `docs/adr/0007-claude-design.md`.

## Qué hace falta

- La app de escritorio de Claude (Mac o Windows) con la sesión iniciada en tu cuenta (Pro o superior).
- Claude Code en ese ordenador, versión 2.1.329 o posterior (pestaña **Code** de la app de escritorio, o la terminal).
- El repositorio en tu ordenador. Si no lo tienes, Claude Code lo clona por ti.

`/design-sync` no funciona desde una sesión en la nube ni por control remoto: tiene que ser una sesión de Claude Code en tu propio ordenador.

## Primera vez

1. Abre la app de Claude y entra en la pestaña **Code**. Elige trabajar en **local** (en tu ordenador) y una carpeta, por ejemplo Documentos.
2. Escribe: «Clona https://github.com/rubolacarcel/tiko-design-system en esta carpeta». Acepta lo que te pregunte.
3. Abre una sesión nueva de Code **dentro de la carpeta `tiko-design-system`** que se acaba de crear.
4. Escribe `/design-sync` y pulsa Intro.
5. Claude te irá preguntando. Respuestas recomendadas:
   - ¿Seguir con la sincronización completa? **Sí.**
   - Nombre del sistema: **Tiko Design System**.
   - Permisos para instalar dependencias, compilar y abrir un navegador para comparar: **sí**.
   - Antes de publicar te dice cuántos archivos envía: **sí**.
6. Al terminar te da un enlace. El sistema aparece en claude.ai en **Ajustes → Design systems** (o Ajustes → Capacidades → Design systems → Gestionar).
7. Claude Code habrá creado o cambiado archivos en `.design-sync/` (el enlace del artefacto, notas). Pídele: «Sube los cambios de .design-sync en una rama y abre un pull request».

La primera vez tarda (puede ser más de una hora) y gasta bastante uso del plan Pro. Si te quedas sin uso a mitad, vuelve a escribir `/design-sync` más tarde: continúa donde lo dejó.

## Diseñar con el sistema

1. En claude.ai abre Claude Design (claude.ai/design, o desde Artefactos).
2. Empieza un diseño y elige **Tiko Design System** como sistema de diseño.
3. Pide pantallas en lenguaje normal, por ejemplo: «Pantalla de Perfil de Tiko para iPhone: foto, nombre, ajustes de avisos con interruptores y cerrar sesión».

## Cuando cambie el sistema

Fusiona el cambio en GitHub, abre Claude Code en la carpeta, escribe «Trae los últimos cambios de main» y luego `/design-sync`. Solo vuelve a comprobar lo que ha cambiado.
