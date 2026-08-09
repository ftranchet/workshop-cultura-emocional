# 0003 — La imagen se dibuja con lienzo, sin biblioteca

**Estado:** aceptada · **Fecha:** 2026-08-09

## Contexto

Hay que generar una imagen vertical de 1080 × 1350 con la consigna y las dos
listas, para compartir en un chat. La solución habitual es una biblioteca de
captura de pantalla que convierte un nodo del DOM en imagen.

## Decisión

Se dibuja con la interfaz de lienzo del navegador, sin biblioteca externa.
El código está en `dominio/compartir.ts`.

## Consecuencias

- El diseño es fijo y simple, así que dibujarlo a mano son unas 150 líneas
  contra ~50 kB de biblioteca.
- No hay riesgo de render: las bibliotecas de captura reimplementan CSS y
  fallan de maneras difíciles de reproducir, sobre todo con tipografías y
  con `backdrop-filter`.
- Hay que esperar `document.fonts.ready` antes de dibujar o el texto sale con
  la tipografía equivocada. Está resuelto y comentado en el código.
- Cambiar el diseño de la imagen es cambiar código, no CSS. Es el costo.
- La misma prohibición de semáforo aplica en la imagen: los dos bloques se
  distinguen por temperatura —arena tibia contra gris azulado frío—, nunca por
  verde y rojo. Es una imagen que va a un grupo de trabajo; si *Con bronca*
  sale en rojo, la persona que la eligió queda señalada.
