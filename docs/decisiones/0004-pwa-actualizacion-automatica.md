# 0004 — Aplicación web progresiva con actualización automática

**Estado:** aceptada · **Fecha:** 2026-08-09

## Contexto

El producto tiene que funcionar sin conexión después de la primera carga: se
usa en salas de reunión con señal irregular. Al mismo tiempo, las
descripciones se van a seguir editando, y alguien con la versión vieja en
caché no se entera nunca.

## Decisión

Trabajador de servicio generado con `vite-plugin-pwa` en modo `autoUpdate`,
con `skipWaiting` y `clientsClaim`. Todo el contenido va precargado; no se
pide nada en tiempo de ejecución.

`vite-plugin-pwa` es una dependencia **de compilación**: no queda nada suyo
corriendo salvo el trabajador de servicio que genera. El compromiso de «sin
dependencias externas en tiempo de ejecución» se mantiene.

## Alternativa descartada

Escribir el trabajador de servicio a mano. Es posible, pero hay que generar y
mantener sincronizada la lista de archivos precargados, que llevan nombre con
hash en cada compilación. Es exactamente el tipo de pieza que se rompe en
silencio.

## Consecuencias

- Después de una visita previa, la aplicación abre en modo avión.
- Una versión nueva se toma en la segunda carga, sin preguntar nada. No hay
  cartel de «hay una actualización disponible»: sería un mensaje más en una
  pantalla que tiene que estar callada.
- `start_url` y `scope` tienen que ser iguales a la ruta base, o el trabajador
  registra fuera de alcance y no funciona nada sin conexión. Está atado a la
  constante `BASE` de `vite.config.ts`.
- Al depurar en local conviene desregistrar el trabajador: es el segundo
  sospechoso cuando algo «no se actualiza».
