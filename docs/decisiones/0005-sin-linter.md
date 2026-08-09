# 0005 — Sin linter: tipos y pruebas

**Estado:** aceptada · **Fecha:** 2026-08-09

## Contexto

Un proyecto de React con TypeScript suele traer ESLint con varios complementos
y Prettier. Son cuatro o cinco dependencias más, una configuración que se
desactualiza con cada versión mayor y una fuente habitual de ruido en los
pull requests.

## Decisión

Sin ESLint y sin Prettier. La verificación es `tsc --noEmit` en modo estricto
—con `noUnusedLocals`, `noUnusedParameters` y `noFallthroughCasesInSwitch`— y
las pruebas del dominio con Vitest. Las dos cosas corren en CI y bloquean la
publicación.

## Consecuencias

- Menos piezas que mantener, que es el criterio rector de este repositorio.
- El estilo del código lo sostiene la revisión, no una herramienta. En un
  repositorio de este tamaño alcanza.
- Se pierden algunos avisos útiles, sobre todo las reglas de dependencias de
  hooks de React. A cambio, no hay comentarios de desactivación de reglas
  dispersos por el código.
- Si algún día entra más gente a escribir código a la vez, esta decisión es la
  primera que conviene revisar.
