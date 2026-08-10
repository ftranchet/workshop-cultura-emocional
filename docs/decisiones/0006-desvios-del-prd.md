# 0006 — Interpretaciones y desvíos del PRD

**Estado:** aceptada · **Fecha:** 2026-08-09

El [PRD](../producto/prd.md) es la fuente de verdad. Este archivo lista, una
por una, las decisiones que se tomaron donde el PRD no decía o donde lo
implementado no coincide literalmente con lo escrito. Ninguna es un olvido:
si alguna está mal, se revierte a lo que dice el PRD.

## Desvíos

**1. La descripción de *A gusto* se reescribió.**
El PRD la daba como «Que te sentis comodo y bien con tu trabajo y entorno
laboral», que tiene marca de género —*cómodo*— y contradice la regla 10.1
«sin marca de género en la descripción, siempre». Quedó: «Que el trabajo y el
entorno te resultan cómodos. Estás bien acá, sin tener que forzar nada». El
adjetivo concuerda ahora con *trabajo y entorno*, no con quien lee.
También se corrigieron acentos en esa entrada. El resto del contenido está
transcripto textualmente.

**2. Tres descripciones usan la familia de la palabra que definen.**
*Incómodo* («la incomodidad…»), *Inquieto* («la inquietud…») y *Rebelde*
(«la rebeldía…»), en los dos mazos. Rompen la regla «sin la palabra que se
está definiendo dentro de la definición», pero vienen así del PRD y el
contraste entre las dos versiones es justamente lo que las hace funcionar.
Se dejaron textuales.

**3. Las palabras largas pasan a dos líneas.**
El PRD pide que la palabra completa entre en una línea y pone *En la
incertidumbre* como caso de prueba. En una grilla de dos columnas en un
teléfono de 390 px eso no es posible a un tamaño legible. Se priorizó el
requisito duro —«las treinta palabras se ven completas, **sin recortes**»—:
el tamaño baja un escalón según el largo y, si aún así no entra, pasa a dos
líneas. Las filas se igualan en alto para que la grilla no quede escalonada.
Nunca hay puntos suspensivos.

**4. El botón de continuar usa `aria-disabled`, no `disabled`.**
El PRD dice «queda deshabilitado con el texto `Sacá 2 para seguir`». Con
`disabled` el botón deja de ser alcanzable por teclado y quien navega así
nunca lee por qué no avanza. Con `aria-disabled` se ve y se comporta igual
—no avanza—, se anuncia como no disponible y su nombre explica qué hacer.

**5. La casilla de comodín vacía se muestra de a una.**
El PRD dice «casillas vacías», en plural, hasta tres por mazo. Tres recuadros
vacíos al final de una grilla de treinta palabras son ruido, y la segunda
aparece igual apenas se completa la primera. El límite de tres por mazo se
respeta.

**6. Un bloque sin palabras no se imprime en el texto compartido.**
El PRD fija el formato con los dos bloques presentes y no dice qué pasa si
alguien no elige nada en una lista. Se omite el bloque entero en vez de dejar
`Quiero sentirme:` con nada debajo: una etiqueta vacía ensucia el conteo
posterior en lugar de ayudarlo. Las etiquetas siguen siendo literales y fijas
cuando hay palabras.

**7. La bienvenida tiene un botón `Seguir donde quedaste`.**
Aparece solo si hay una selección en curso. El PRD pide conservar la selección
ante una recarga —lo que el ruteo por hash ya resuelve— pero no dice qué pasa
cuando alguien vuelve a abrir el enlace pelado. Sin este botón, volver a
entrar deja la selección guardada e inalcanzable.

**8. La indicación de un solo uso se descarta con `click`, no con
`pointerdown`.**
Al sacar el aviso la grilla sube. Descartándolo en `pointerdown`, el estado
cambia entre apretar y soltar, el dedo termina sobre otra carta y el toque se
pierde: el primer toque de la sesión no elegía nada. Con `click`, el primer
toque hace las dos cosas.

**9. Los parámetros del enlace se aplican solo mientras no haya nada
elegido.**
El PRD los define como «prellenado editable, no configuración impuesta». Si se
aplicaran en cada carga, una recarga con el enlace en la barra pisaría lo que
la persona editó. Una vez que empezó a elegir, lo suyo gana.

**10. Lo elegido se muestra siempre en orden alfabético.**
En la bandeja, en la pantalla de cartas, en el texto y en la imagen. El PRD
muestra ejemplos alfabéticos pero no lo dice. El orden de toque sería
información sobre la persona que nadie pidió.

**11. El modo mostrar separa los dos mazos con una línea, sin rótulos.**
El PRD dice «solo las palabras, sin encabezado». Sin ninguna separación, seis
palabras seguidas no se entienden. Una línea no es texto y mantiene la regla.
Además usa negro sobre blanco puro en vez de la paleta de la aplicación,
porque ahí el requisito es literalmente «máximo contraste».

**12. Hay una clave más en el almacenamiento local.**
`dinamic.emociones.pista.v1` guarda si ya se mostró la indicación de un solo
uso. El PRD pide que la indicación «no vuelva» pero no le asigna clave. Se
borra junto con el resto desde Configuración.

**13. La pantalla de cartas tiene la flecha de volver en la esquina.**
El PRD dibuja la pantalla 5.6 con `Volver a elegir` como única salida hacia
atrás. Ese botón vuelve al principio del recorrido, no un paso: quien entra a
ver sus cartas y quiere corregir la última lista se encuentra sin el gesto que
venía usando en todas las pantallas anteriores. La flecha vuelve a
`No quiero sentirme` y `Volver a elegir` sigue haciendo lo que dice el PRD.

## Lo que quedó sin construir, por diseño

- **Etapa 6 del PRD** —una sesión con un equipo interno de Dinamic antes de
  usarla con un cliente— no es código. Está en la
  [lista de pruebas manuales](../tecnica/pruebas.md) como la prueba que no
  reemplaza ninguna.
- **Historial personal en el dispositivo** y **forma de trato sin marca de
  género** están contemplados en el modelo de datos (`historial.v1`
  reservada, `Trato` extensible a `"n"`) y no implementados, como pide el PRD.
