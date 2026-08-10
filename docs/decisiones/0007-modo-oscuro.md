# 0007 — Modo oscuro

**Estado:** aceptada · **Fecha:** 2026-08-10

## Contexto

La herramienta se usa en salas de reunión, muchas veces con las luces bajas y
un proyector encendido. Una pantalla clara a pantalla completa en ese contexto
molesta a quien la sostiene y a quien está al lado.

## Decisión

Modo oscuro que sigue la preferencia del sistema, con la posibilidad de
forzarlo desde Configuración: **Automático · Claro · Oscuro**.

Se implementa redefiniendo los tokens de color y nada más. Ningún componente,
ninguna utilidad y ninguna regla de la hoja de estilos sabe que existe un
segundo tema: `estilos.css` tiene un único bloque `:root[data-tema="oscuro"]`
con quince variables.

`data-tema` lo estampa un script en `index.html`, antes del primer pintado,
con el valor **ya resuelto** —siempre `claro` u `oscuro`, nunca `auto`—. Eso
es lo que permite que la hoja tenga un solo bloque en vez de una copia dentro
de una consulta de medios, y evita el destello blanco al abrir la aplicación
en una sala a oscuras.

## Consecuencias

- Una clave más en el almacenamiento local, `dinamic.emociones.tema.v1`, que
  solo se escribe cuando alguien elige explícitamente: `auto` es el valor por
  defecto y se guarda borrando la clave. Se borra con el resto desde
  Configuración.
- El compromiso de contraste es el mismo en los dos temas: 4,5:1 en texto,
  3:1 en bordes de control. La tabla está en
  [accesibilidad](../tecnica/accesibilidad.md).
- La distinción por temperatura entre los mazos se conserva: marrón cálido
  contra azul grisáceo frío. **Sigue sin haber verde y rojo**, que es la regla
  que importa.
- El modo mostrar cambia con el tema: negro sobre blanco en claro, blanco
  sobre negro en oscuro. El requisito es «máximo contraste», y el máximo
  contraste es el del ambiente, no un color fijo: blanco a pantalla completa
  en una sala oscura encandila en lugar de leerse.
- Nueve líneas de JavaScript en línea en `index.html`, con los dos colores de
  barra repetidos ahí y en `constantes.ts`. Es el costo de no tener destello.

## Lo que no cambia

**La imagen que se comparte se genera siempre clara.** Es un artefacto que
sale de la aplicación y va a un chat de trabajo, donde quince personas pegan
la suya: si la mitad saliera oscura y la mitad clara, el hilo quedaría
disparejo sin que nadie lo haya decidido. Además el pie de marca está pensado
sobre papel. El tema es de la aplicación, no de lo que la aplicación produce.

**El manifiesto sigue declarando colores claros.** `theme_color` y
`background_color` no pueden depender del tema; afectan la pantalla de arranque
de la aplicación instalada y nada más. La barra del navegador sí se ajusta, con
la etiqueta `theme-color`, que se reescribe al resolver el tema.
