# Lo que no se construye

Esta lista es tan parte del producto como las pantallas. Cuando aparezca un
pedido que esté acá, la respuesta es esta página, no una discusión nueva.

## No se construye

- Sala de sesión en vivo, backend, base de datos, cuentas.
- Pantalla de facilitador, panel, generación de códigos QR.
- Conteo o agregación dentro de la aplicación.
- Forma de trato sin marca de género.
- Historial personal en el dispositivo.
- Mazos alternativos o personalizados por cliente.
- Cualquier idioma que no sea español rioplatense.
- Cualquier función que cruce datos de más de una sesión.

Las dos del medio —forma de trato sin marca de género e historial— están
contempladas en el modelo de datos: `Trato` es extensible a `"n"` y la clave
`dinamic.emociones.historial.v1` está reservada. El resto, no, y está bien.

## Y el producto tampoco

- Puntúa emociones.
- Calcula índices.
- Produce semáforos.
- Infiere estados de ánimo.
- Recomienda acciones automáticamente.
- Rankea personas o equipos.
- Genera tendencias de clima.
- Pide una cuenta.
- Exige datos personales.
- Envía selecciones a DINAMIC por defecto.

## Por qué

El producto se usa en una sala donde alguien va a leer en voz alta que se
siente *Invisible* o *Con bronca*. Todo lo de arriba convierte esa frase en un
dato sobre esa persona. En el momento en que la herramienta parece medir, la
gente empieza a elegir la respuesta correcta en lugar de la propia, y no queda
nada que conversar.

Por eso también, en la dirección visual: nada de verde y rojo, nada de
medidores, nada de barras de progreso emocional, nada de emojis de caras ni
mensajes de ánimo automáticos.

## Lo que sí es tentador y sigue estando mal

**«Un panel para el facilitador, chiquito».** Necesita servidor. Un servidor
necesita quien lo mantenga, y en el momento en que existe, alguien va a
preguntar si se pueden guardar las respuestas.

**«Contar cuántos eligieron cada palabra».** Es agregación. Convierte la
conversación en un gráfico y le da a la sesión un resultado, que es
exactamente lo que no tiene que tener.

**«Marcar los pares espejo cuando alguien elige los dos lados».** Es
interpretar. Los pares están documentados
[para quien facilita](../facilitacion/guia-de-facilitacion.md), que es una
persona y puede leer la sala. La aplicación no.
