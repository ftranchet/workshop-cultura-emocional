# Registro de cambios

Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/).

## [1.0.0] — 2026-08-09

Primera versión. Cubre las etapas 1 a 5 del
[PRD](docs/producto/prd.md#11-etapas-de-construcción); la etapa 6 es una
sesión con un equipo interno y no es código.

### Agregado

- Los sesenta términos con sus descripciones y las ocho consignas de ejemplo.
- Las ocho pantallas: preferencia de trato, bienvenida, consigna y máximo,
  los dos mazos, la carta abierta, tus cartas, modo mostrar y configuración.
- Carta de dos zonas: la palabra abre la descripción, el círculo elige.
- Límite blando: se puede marcar de más; el contador avisa y el botón de
  continuar dice cuántas hay que sacar. Nunca se desmarca nada solo.
- Comodines: hasta tres palabras propias por mazo, que cuentan para el máximo.
- Ruteo por hash y persistencia en el almacenamiento local: recargar en
  cualquier punto devuelve al mismo lugar con la misma selección.
- Prellenado por enlace (`?c=` y `?n=`) y botón para copiar un enlace con la
  consigna.
- Compartir texto con formato fijo y compartir imagen de 1080 × 1350 dibujada
  con lienzo, sin biblioteca externa.
- Aplicación web progresiva: funciona sin conexión después de la primera
  carga, con actualización automática.
- Publicación automática en GitHub Pages al empujar a `main`.
- Documentación de producto, contenido, facilitación, técnica y decisiones.
