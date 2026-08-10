# Registro de cambios

Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/).

## [Sin publicar]

### Agregado

- **Flecha de volver en la pantalla de cartas**, en la esquina superior
  izquierda, igual que en las pantallas anteriores. Vuelve un paso, a
  `No quiero sentirme`; `Volver a elegir` sigue llevando al principio del
  recorrido.

### Cambiado

- La flecha de volver vive en un solo componente (`BotonVolver`), en vez de
  repetida en cada pantalla que la usa.
- **`Sobre DINAMIC` en Configuración** trae el texto nuevo: qué hace la
  consultora y en qué campos.
- El nombre de la consultora se escribe **DINAMIC**, en mayúsculas, en toda la
  aplicación y en la documentación. El dominio `dinamic.com.ar`, las claves de
  almacenamiento y los nombres de archivo no cambian.

## [1.1.1] — 2026-08-10

Auditoría de código y documentación. Sin cambios de alcance.

### Corregido

- **`Seguir donde quedaste` no aparecía nunca.** La bienvenida guardaba su
  propio paso, así que volver a abrir el enlace pelado pisaba el único dato
  que hacía falta para ofrecer el botón. Ahora `paso` lo escribe un solo
  lugar, `App.tsx`, y solo para las pantallas del recorrido.
- **La imagen compartida se salía del lienzo.** Una consigna larga sin
  espacios o una palabra propia de cuarenta letras se dibujaban fuera del
  panel y quedaban cortadas por el borde; con muchas palabras, el segundo
  bloque se metía debajo del pie de marca. El corte de líneas ahora cae por
  caracteres cuando hace falta y el tamaño de palabra baja hasta que el
  contenido entra.
- El separador `·` podía quedar solo al principio de una línea de la imagen.
- Cambiar de pantalla dejaba la página desplazada donde estaba la anterior:
  entrar a Configuración desde una grilla aterrizaba en la mitad.
- Configuración volvía al paso guardado y no a la pantalla desde la que se
  abrió.
- Los bordes de la imagen habían quedado con los valores anteriores a la
  corrección de contraste de 1.1.0.
- Si el disco aceptaba una escritura y rechazaba la siguiente, o rechazaba un
  borrado, ganaba el valor viejo: `Borrar mis datos` podía parecer no haber
  hecho nada.

### Cambiado

- Las reglas de qué está elegido, cuántas son y si una palabra propia se puede
  agregar pasaron del contexto de React a `dominio/seleccion.ts`, donde se
  prueban sin navegador.
- La resolución del tema pasó a `dominio/tema.ts` por el mismo motivo.
- Los enlaces de las plantillas de issue y de pull request son absolutos.

### Agregado

- `coherencia.prueba.ts`: vigila los literales que viven en más de un archivo
  —la ruta base, la clave y los colores del tema en `index.html`, la paleta
  del lienzo, las claves de almacenamiento documentadas—. Sin esas pruebas la
  divergencia es silenciosa.
- Pruebas de `dominio/seleccion.ts`, de `dominio/tema.ts`, del corte de líneas
  del lienzo y del almacenamiento sin disco. De 39 a 80.

### Eliminado

- `palabrasDe` y `reiniciarSeleccion`, que no usaba nadie.

## [1.1.0] — 2026-08-10

### Agregado

- Modo oscuro. Sigue la preferencia del sistema y se puede forzar desde
  Configuración: Automático · Claro · Oscuro. El tema se resuelve antes del
  primer pintado, así que abrir la aplicación en una sala a oscuras no
  empieza con un destello blanco.
- El modo mostrar acompaña el tema: blanco sobre negro en oscuro, negro sobre
  blanco en claro.

### Corregido

- Los bordes de las fichas de la bandeja en tema claro no llegaban al mínimo
  de 3:1 sobre el fondo que pide el PRD. `--color-arena-borde` y
  `--color-frio-borde` se oscurecieron.

### Sin cambios, a propósito

- La imagen que se comparte se sigue generando clara en los dos temas: es un
  artefacto que va a un chat de trabajo donde se juntan las de todos.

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
