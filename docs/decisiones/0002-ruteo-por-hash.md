# 0002 — Ruteo por hash

**Estado:** aceptada · **Fecha:** 2026-08-09

## Contexto

Ocho pantallas. GitHub Pages no reescribe rutas: cualquier dirección que no
sea un archivo real devuelve 404, así que el ruteo por camino exigiría el
truco del `404.html` —una copia del `index.html` que recupera la ruta con
JavaScript— y una recarga extra en cada entrada directa.

## Decisión

Ruteo por hash (`#/deseadas`, `#/cartas`, `#/config`), escrito a mano en
`dominio/ruteo.ts` y `estado/ruta.ts`. Sin biblioteca de ruteo.

Los parámetros de prellenado viajan dentro del hash (`#/?c=…&n=3`), aunque
también se leen si alguien los pega antes del `#`.

## Consecuencias

- Nada que configurar en el servidor y ningún `404.html` que mantener
  sincronizado.
- Recargar en cualquier pantalla vuelve a esa pantalla, que es un requisito
  del producto.
- Un enrutador de terceros serían unos 10 kB y una dependencia más para
  resolver un `switch` de ocho casos y un `hashchange`.
- Las direcciones llevan `#`. Es feo en un mensaje de chat y no cambia nada
  más.
