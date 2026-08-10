# Documento de requisitos — Selector de emociones

---
## 1. Qué es

Una persona abre un enlace, recibe una consigna y recorre dos listas: emociones que quiere sentir y emociones que no quiere sentir. Elige hasta tres o hasta cinco de cada una, según lo que haya indicado quien facilita. Puede tocar cualquier palabra para leer qué significa. Al terminar, la aplicación le muestra sus seleccionadas y le permite compartirlas como texto o como imagen.

Quien facilita junta lo que llegó al chat del equipo y lo lleva a la conversación. La aplicación no participa de esa parte.

Eso es todo el producto.

Es una herramienta que existe en un enlace. Sin backend, sin base de datos, sin cuentas, sin panel, sin dependencia del equipo de sistemas de la consultora. Cualquier persona de DINAMIC la usa mañana sin pedirle permiso a nadie. Toda decisión de diseño que agregue una pieza a mantener está mal, aunque mejore la experiencia.

---

## 2. Objetivos y anti-objetivos

### 2.1 Objetivo

Que un equipo tenga una conversación concreta sobre cómo se siente o cómo quiere sentirse, con un vocabulario suficientemente rico como para evitar respuestas genéricas del tipo *bien*, *mal*, *motivado* o *estresado*.

### 2.2 El producto debe

- Funcionar sin explicación previa.
- Funcionar en un celular o en una pestaña de navegador de escritorio.
- Permitir leer antes de elegir.
- Funcionar sin conexión después de la primera carga.
- Conservar la selección si la página se recarga o si el teléfono se bloquea.
- Permitir mostrar las elecciones propias a otra persona desde aproximadamente 1,5 metros.
- Permitir compartir la selección como texto y como imagen, en un formato que una persona lea sin esfuerzo.
- Evitar cualquier apariencia de evaluación de desempeño o de medición psicológica.

### 2.3 El producto no debe

- Puntuar emociones.
- Calcular índices.
- Producir semáforos.
- Inferir estados de ánimo.
- Recomendar acciones automáticamente.
- Rankear personas o equipos.
- Generar tendencias de clima.
- Pedir una cuenta.
- Exigir datos personales.
- Enviar selecciones a DINAMIC por defecto.

---

## 3. Roles

**No hay roles en la aplicación.** Todos abren el mismo enlace y ven las mismas pantallas.

Quien facilita hace tres cosas, todas por fuera del producto: dice la consigna, indica si son tres o cinco, y junta lo que la gente comparte en el chat.
---

## 4. El bucle central

```
Consigna (hablada) → Selección (≤3 o ≤5 por mazo) → Tus elecciones → Compartir → Conversación
```

Los tres primeros pasos son producto. El cuarto es un botón. El quinto y el sexto son de quien facilita, y no se tocan.

---

## 5. Pantallas

Ocho pantallas. Ruteo por hash. Cada una con sus criterios de aceptación.

### 5.0 Preferencia de trato

Aparece **solo** si el dispositivo no tiene preferencia guardada.

```
¿Cómo preferís que te hablemos?

[ Asombrado ]   [ Asombrada ]

Elegí la que te resulte más cómoda. Lo podés cambiar cuando quieras.
```

- Un toque guarda y entra. Sin botón de confirmación.
- La preferencia vive en el almacenamiento local. Navegación privada o borrado de datos la hacen reaparecer; es aceptable.
- La pregunta es sobre **trato**, no sobre identidad. No decir "género", no pedir ningún otro dato.

### 5.1 Bienvenida

Primera pantalla de quien vuelve.

```
¡Hola!

Vamos a hablar sobre emociones en el trabajo.

Vas a elegir emociones que querés sentir y emociones que no.

Después las compartimos y conversamos.

No hay respuestas correctas y nadie te puntúa.

[ Empezar ]

En DINAMIC ayudamos a las personas y organizaciones
a crecer de manera sostenida.
```

- El texto no dice un número, porque el número todavía no está elegido.
- *DINAMIC* enlaza a `https://www.dinamic.com.ar/`, con `target="_blank"` y `rel="noopener"`.
- Ícono de configuración en la esquina.

### 5.2 Consigna y máximo

```

La consigna de hoy

Tu facilitador te va a compartir una consigna. Escribila acá para tenerla presente.


[ ¿Cómo querés sentirte trabajando acá?          ]   ← opcional, máx. 140

Máximo de palabras por lista

        ( ) 3        (•) 5
[ Comenzar ]
```

- El campo de consigna es **opcional**. Se puede empezar vacío. Si se completa, la consigna acompaña las pantallas de selección y aparece en el texto y la imagen compartidos.
- Ocho consignas de ejemplo, tocables, que completan el campo:

| Contexto | Consigna |
|---|---|
| Check-in de reunión | ¿Cómo llegás a esta reunión? |
| Check-in semanal | ¿Cómo venís esta semana? |
| Anuncio de cambio | ¿Cómo te hace sentir esta noticia? |
| Retrospectiva | ¿Cómo te sentiste durante este proyecto? |
| Cultura deseada | ¿Cómo querés sentirte trabajando acá? |
| Empatía de líder | ¿Cómo creés que se siente tu equipo? |
| Cierre de sesión | ¿Cómo te vas de este encuentro? |
| Ingreso de gente nueva | ¿Cómo querés sentirte en tus primeros 90 días? |

Los ejemplos son disparadores. Lo interesante casi siempre es la consigna que arma quien facilita para ese equipo y ese día.

- **Prellenado opcional por enlace.** Si la dirección trae `?c=` o `?n=`, esos valores llegan cargados y editables. Nadie está obligado a usarlo: es útil cuando la consigna es larga o la sesión es remota y no hay voz de por medio. La aplicación **lee** esos parámetros; no hay ninguna pantalla que los genere.
- Junto al campo, una vez completado, aparece `Copiar enlace con esta consigna`. Es un botón, no una pantalla, y está disponible para cualquiera. Si se decide cortarlo, no cambia nada más del producto.

### 5.3 y 5.4 Selección — deseadas, después no deseadas

Deseadas primero. Empezar por lo deseado evita que la sesión arranque en registro defensivo.

```
┌──────────────────────────────────────┐
│ ← ¿Cómo querés sentirte…?      3/3   │  encabezado fijo
├──────────────────────────────────────┤
│  Quiero sentirme                     │
│                                      │
│  ┌────────────┐  ┌────────────┐      │
│  │ A gusto   ○│  │ Abierto   ●│      │  grilla alfabética
│  └────────────┘  └────────────┘      │
│              …                       │
├──────────────────────────────────────┤
│ Abierto · Libre · Valorado           │  bandeja
│ [ Continuar ]                        │
└──────────────────────────────────────┘
```

- **Orden alfabético.** Ordenar con `localeCompare('es')` sobre la palabra tal como se escribe, incluidas las que empiezan con preposición (*A gusto*, *Con bronca*, *En duda*). Sin ignorar acentos ni artículos: lo predecible le gana a lo elegante.
- Propiedad útil del orden alfabético: **es el mismo para las dos formas de trato**, porque masculino y femenino difieren solo en la terminación. La grilla se ve igual en todos los teléfonos de la sala, así que quien facilita puede decir "la de arriba a la derecha" y todos miran lo mismo.
- Grilla de dos columnas en celular, tres o cuatro en escritorio.
- Bandeja inferior fija con lo elegido; se puede quitar desde ahí.
- Retroceso entre mazos sin perder lo elegido.
- Se puede continuar con cero seleccionadas, con confirmación suave: `No elegiste ninguna. ¿Seguimos igual?`

1. Se puede marcar de más mientras se recorre la lista.
2. Al pasar el máximo, el contador cambia de color y la bandeja muestra todo lo marcado.
3. El botón de continuar queda deshabilitado con el texto `Sacá 2 para seguir`.
4. Nunca se bloquea una carta ni se desmarca otra automáticamente.

**Criterios de aceptación:** las treinta palabras se ven completas, sin recortes (probar con *En la incertidumbre*) · el contador refleja el estado en el momento · recargar conserva la selección y el mazo en curso · pasar del máximo no desmarca nada.

### 5.5 La carta abierta

Se abre al tocar la palabra. Ocupa la pantalla o casi.

```
┌──────────────────────────────────────┐
│                                  ✕   │
│                                      │
│   Escuchado                          │
│                                      │
│   Lo que decís es tenido en cuenta.  │
│   Se nota cuando una idea tuya       │
│   vuelve en la decisión de otro.     │
│                                      │
│   [ Elegir ]                         │
└──────────────────────────────────────┘
```

- La palabra aparece solo en la forma de trato elegida.
- El botón dice `Elegir` o `Quitar` según el estado. La acción cierra la carta y devuelve a la grilla en la misma posición de barrido.
- Cerrar sin elegir no cambia nada.

### 5.6 Tus cartas

```
Estas son tus cartas

Quiero sentirme
  Abierto · Libre · Valorado

No quiero sentirme
  Desbordado · Invisible · Confundido

[ Compartir texto ]  [ Compartir imagen ]

[ Mostrar en grande ]   [ Volver a elegir ]
```

`Volver a elegir` regresa al primer listado con todo intacto.

#### Compartir texto

Formato exacto [FIJO]:

```
¿Cómo querés sentirte trabajando acá?

Quiero sentirme:
Abierto, Libre, Valorado

No quiero sentirme:
Desbordado, Invisible, Confundido

— Workshop de cultura emocional por: www.dinamic.com.ar
```

- Primera línea: la consigna, si se completó. Si no, se omite junto con la línea en blanco.
- Las etiquetas `Quiero sentirme:` y `No quiero sentirme:` son **literales y fijas**. Es lo que permite que quince mensajes distintos se junten y se cuenten después sin ambigüedad.
- Las palabras propias van en la lista, entre las demás, tal como se escribieron.
- Usa la interfaz nativa de compartir cuando existe; copia al portapapeles cuando no, con confirmación visible `Copiado`.
- La línea final es la única distribución que tiene la herramienta: es así como la próxima persona la encuentra. Cuesta una línea de ruido por mensaje en el chat.

#### Compartir imagen

- Lienzo fijo de **1080 × 1350** (vertical, que es como se lee en un teléfono).
- Contenido: consigna arriba si existe · bloque `Quiero sentirme` · bloque `No quiero sentirme` · pie con la marca DINAMIC y `dinamic.com.ar`.
- Tamaño de palabra adaptativo: 56 px hasta 6 palabras en total, 44 px de 7 a 10, 36 px de 11 a 16.
- Se dibuja **con la interfaz de lienzo del navegador, sin biblioteca externa**. El diseño es fijo y simple; una biblioteca de captura de pantalla agrega peso, riesgo de render y una dependencia que mantener. Esperar `document.fonts.ready` antes de dibujar, o el texto sale con la tipografía equivocada.
- Se muestra en pantalla a tamaño reducido y además se ofrece `navigator.share({ files })` cuando existe, con respaldo a descarga. Que la imagen esté visible es lo que hace que el camino nunca falle: siempre se puede mantener presionado y guardar.
- **La misma prohibición de semáforo aplica acá.** Es una imagen que va a un grupo de trabajo; si *Con bronca* sale en rojo, la persona que la eligió queda señalada.

### 5.7 Modo mostrar

Existe por un requisito literal: que alguien lea tus cartas desde metro y medio.

- Solo las palabras. Sin descripciones, sin botones, sin encabezado.
- Tipografía mínima 40 px, ideal 56 px o más en celular.
- Máximo contraste.
- Funciona horizontal y vertical.
- Un toque en cualquier lado vuelve.

### 5.8 Configuración

Ruta `#/config`, accesible desde cualquier pantalla.

- Cómo preferís que te hablemos.
- Borrar mis datos de este dispositivo, con confirmación.
- Versión de la aplicación.
- Enlace a DINAMIC y breve explicacion de la empresa.

---

## 6. El componente carta

Es el detalle que define la calidad de la herramienta, porque **seleccionar y leer compiten por el mismo gesto**.

| Zona | Gesto | Resultado |
|---|---|---|
| La palabra (todo el resto de la casilla) | Toque | Abre la carta: palabra grande, descripción y botón `Elegir` / `Quitar` |
| El círculo de la esquina | Toque | Elige o quita en el momento, sin abrir nada |

- Área táctil del círculo: mínimo 44 × 44 px, aunque el círculo dibujado sea menor.
- El círculo tiene aspecto de control, no de decoración: borde visible vacío, relleno más tilde elegido.
- El estado seleccionado **no se codifica solo con color**: relleno + tilde + peso de borde.
- Indicación de un solo uso la primera vez: `Tocá la palabra para leerla. Tocá el círculo para elegirla.` Se descarta con cualquier toque y no vuelve.
- Nombres accesibles diferenciados: el círculo anuncia `Elegir Escuchado`, la palabra anuncia `Leer qué significa Escuchado`.
- La descripción es lo que permite usar la herramienta sin facilitador presente. No es un adorno.

---

## 7. Dirección visual

1. **Sin semáforo.** Las dos listas comparten fondo y estructura. Si se los distingue, es por temperatura (arena tibia contra gris azulado frío), nunca por verde y rojo. Verde y rojo convierten *Con bronca* en una respuesta incorrecta.
2. **La palabra es el objeto.** El mayor peso tipográfico de toda la aplicación es la palabra de la carta abierta. Todo lo demás es interfaz de servicio y baja de jerarquía.
3. **Densidad honesta.** Treinta palabras en un teléfono son un barrido largo. Que la palabra completa entre en una línea le gana a cualquier consideración estética; *En la incertidumbre* es el caso de prueba.
4. **Movimiento mínimo.** Transiciones de 150 a 200 ms, solo al abrir y cerrar carta y al cambiar de lista. Respetar `prefers-reduced-motion`. Las animaciones celebratorias leen como aplicación de bienestar corporativo y activan exactamente la desconfianza que el producto intenta evitar.

**Prohibido:** emojis de caras, íconos de emoción, ilustraciones de personas, medidores, barras de progreso emocional, mensajes de ánimo automáticos.

---

## 8. Accesibilidad

Es una herramienta sobre sentirse incluido. La barra es más alta de lo habitual, no más baja.

- Contraste mínimo 4,5:1 en texto y 3:1 en bordes de control.
- Ningún estado codificado únicamente por color.
- Objetivos táctiles de 44 px como mínimo.
- Recorrido completo por teclado, con foco visible en todo control.
- La carta abierta atrapa el foco y se cierra con `Escape`.
- El contador anuncia sus cambios (`aria-live="polite"`).
- Texto que escala hasta 200 % sin romper la grilla.
- `prefers-reduced-motion` respetado.

---

## 9. Arquitectura y modelo de datos

### 9.1 Base

Vite + React + TypeScript + Tailwind. Contenido en archivos JSON del repositorio. Estado en el almacenamiento local del navegador. Sin backend, sin analítica, sin cookies de terceros, sin dependencias externas en tiempo de ejecución.

Despliegue: GitHub Pages y nada más. Se publica desde el repositorio. Sin dominio propio, sin registros de nombres de dominio, sin proveedor de red de distribución, sin certificados que renovar, sin nada que le tengamos que pedir a nadie. La dirección de la herramienta es https://<organización>.github.io/<repositorio>/.

Consecuencias técnicas, todas obligatorias:

base: "/<repositorio>/" en vite.config.ts. Es el error número uno al publicar una aplicación de Vite en GitHub Pages: el valor por defecto es /, la página carga en blanco y todos los archivos dan 404. Se define una sola vez y todo lo demás cuelga de ahí.
Ninguna ruta absoluta que empiece con / en código, hojas de estilo ni manifiesto. Todo relativo o construido sobre import.meta.env.BASE_URL.
Ruteo por hash. GitHub Pages no reescribe rutas: cualquier dirección que no sea un archivo real devuelve 404. Con hash no hace falta el truco del 404.html.
Manifiesto: start_url y scope iguales a la ruta base, o el trabajador de servicio registra fuera de alcance y la aplicación no funciona sin conexión.
Archivo .nojekyll en la raíz publicada. Cuesta cero y evita que se ignoren carpetas que empiezan con guion bajo.
Publicación por GitHub Actions con el flujo oficial de Pages, disparado al empujar a main. Sin gh-pages, sin subir la carpeta a mano.
Una sola constante URL_APP en el código, usada por el texto y la imagen compartidos. Si algún día se decide poner un dominio propio, es cambiar esa constante, el base y un archivo CNAME. Nada más.

Repositorio público. Pages gratuito lo requiere. Consecuencia no técnica que conviene decidir a conciencia: los sesenta términos con sus descripciones quedan visibles y copiables. Esa curaduría es el activo del producto, no el código.

Aplicación web progresiva: funciona sin conexión después de la primera carga. Todo el contenido va empaquetado; no se pide nada en ejecución. El trabajador de servicio se configura en modo de actualización automática, porque las descripciones se van a seguir editando y una persona con la versión vieja en caché no se entera hasta que el trabajador se renueve.

9.2 Estructura
src/
  contenido/
    emociones.json        60 términos
    consignas.json        8 ejemplos
  dominio/
    tipos.ts
    almacenamiento.ts     lectura, escritura, versión, migración
    enlace.ts             lectura de parámetros de la dirección
    compartir.ts          armado del texto y dibujo de la imagen
  componentes/
    Carta.tsx  GrillaCartas.tsx  CartaAbierta.tsx  Contador.tsx  Bandeja.tsx
  pantallas/
    ...

dominio/ no importa nada de React. Es la parte que se prueba sin navegador y donde están todas las decisiones que importan.

9.3 Tipos
ts
export type Trato = "m" | "f";                    // extensible: "n" en v2
export type Mazo = "deseadas" | "noDeseadas";

export type Emocion = {
  id: string;                    // "des-escuchado" | "nod-invisible"
  mazo: Mazo;
  formas: Record<Trato, string>; // invariables: mismo valor en todas
  invariable: boolean;
  descripcion: string;           // siempre sin marca de género
};

export type Comodin = { mazo: Mazo; texto: string };   // máx. 40 caracteres

export type Seleccion = {
  version: 1;
  consigna: string;              // puede ser cadena vacía
  max: 3 | 5;
  deseadas: string[];            // ids
  noDeseadas: string[];
  comodines: Comodin[];
  paso: "bienvenida" | "consigna" | "deseadas" | "noDeseadas" | "cartas";
  actualizado: string;           // ISO
};

Regla crítica: los identificadores son únicos por lista, no por palabra. Incómodo, Inquieto y Rebelde existen en las dos listas con descripciones distintas y no se fusionan nunca.

No hay campo de familia ni de orden: el orden se calcula al vuelo, alfabéticamente, sobre la forma de trato elegida.

9.4 Almacenamiento local

| Clave | Contenido |
|---|---|
| `dinamic.emociones.trato.v1` | `"m"` o `"f"` |
| `dinamic.emociones.actual.v1` | objeto `Seleccion` |
| `dinamic.emociones.historial.v1` | arreglo de `Seleccion`, máximo 20 — [v2] |

Toda lectura pasa por `almacenamiento.ts`, valida `version` y descarta lo que no entiende en lugar de romper. Escritura con `try/catch`: en navegación privada de algunos navegadores el almacenamiento falla y la aplicación tiene que seguir funcionando en memoria.

### 9.5 Parámetros de la dirección

`#/?c=<consigna>&n=3`

| Parámetro | Valores | Por defecto |
|---|---|---|
| `c` | consigna codificada, máx. 140 caracteres | vacío |
| `n` | `3` o `5` | `5` |

Valores inválidos se ignoran y se usa el valor por defecto. Nunca romper por un enlace mal formado. Ambos parámetros son **prellenado editable**, no configuración impuesta.

### 9.6 Comodines

- Hasta tres por mazo.
- Aparecen al final de la grilla, después de la última palabra alfabética, como casillas vacías con el texto `Escribí la tuya`.
- **Cuentan para el máximo.** Son una carta más.
- Máximo 40 caracteres, sin saltos de línea.
- Se guardan en el dispositivo y se incluyen textualmente en el texto y en la imagen.

---

## 10. Contenido: los sesenta términos

### 10.1 Reglas de redacción

Cada descripción tiene dos partes: **una línea que dice qué es** y **puede llegar a haber una línea que dice cómo se nota**. La segunda hace el trabajo: convierte un adjetivo en una conducta observable y vuelve discutible la elección, pero no es obligatorio de que exista.

- Voseo. Sin lunfardo.
- Sin marca de género en la descripción, siempre.
- Sin jerga de recursos humanos ni de coaching.
- Sin la palabra que se está definiendo dentro de la definición.
- Máximo dos oraciones. Segunda persona, presente.

### 10.2 Lista deseadas (30) — orden alfabético

| Palabra | Descripción |
|---|---|
| A gusto | Que te sentis comodo y bien con tu trabajo y entorno laboral. |
| Abierto / Abierta | Que podés decir lo que pensás sin filtrarlo antes. Se nota cuando decís algo incómodo y la conversación sigue con normalidad. |
| Acompañado / Acompañada | Que no atravesás las cosas en soledad. Alguien está, aunque no pueda resolver nada. |
| Agradecido / Agradecida | Que valorás lo que tenés en este lugar. |
| Alegre | Que hay semanas en las que empezar el lunes no cuesta. Que se nota en el tono, no solo en los resultados. |
| Apoyado / Apoyada | Que alguien te respalda cuando hay costo. Frente a un cliente, frente a otra área, frente a un error. |
| Atento / Atenta | Presente de verdad, no a medias. Sin la cabeza en la próxima reunión/tarea. |
| Audaz | Que te animás a lo que no está probado. Que proponer algo distinto no te cuesta reputación. |
| Bienvenido / Bienvenida | Que hay un lugar para vos en este equipo. No que te toleran: que te esperaban. |
| Conectado / Conectada | Que hay vínculo real con la gente, no solo trabajo compartido. Sabés algo de sus vidas y ellos de la tuya. |
| Cuidado / Cuidada | Que a alguien le importa cómo estás, no solo cómo rendís. Alguien nota cuando algo te pasa, aunque no lo digas. |
| Curioso / Curiosa | Con ganas de preguntar y de averiguar. Que hacer preguntas está bien visto. |
| Divertido / Divertida | Que hay lugar para pasarla bien mientras trabajás. Que reírse no es perder el tiempo. |
| Empático / Empática | Que entendés lo que le pasa al otro antes de opinar. Se nota cuando alguien pregunta en vez de suponer. |
| Enérgico / Enérgica | Que tenés nafta para lo que viene. Que el trabajo te da energía en vez de sacártela. |
| Escuchado / Escuchada | Lo que decís es tenido en cuenta. Se nota cuando una idea tuya modifica decisiones. |
| Incómodo / Incómoda | La incomodidad de estar creciendo. Aparece cuando te dan un desafío que te queda un poco grande. |
| Inquieto / Inquieta | La inquietud que mueve. Las ganas de que las cosas sean distintas. |
| Inspirado / Inspirada | Que algo de acá te enciende. Que te vas de una reunión con ganas de hacer algo. |
| Involucrado / Involucrada | Que te llaman antes de decidir, no después. Que tu opinión llega a tiempo de cambiar algo. |
| Libre | Que decidís vos cómo hacer tu trabajo. Te dan el qué y confían en tu cómo. |
| Orgulloso / Orgullosa | Que lo que hacés te representa. Que lo contás afuera sin bajar la voz. |
| Querido / Querida | Que te quieren, no solamente que te valoran. Si mañana no estuvieras, extrañarían a la persona, no al puesto. |
| Rebelde | La rebeldía que construye: la que cuestiona lo que hay. Que «siempre se hizo así» no cierra ninguna discusión. |
| Relajado / Relajada | Que las cosas no se hacen un drama. Los problemas son problemas, no crisis. |
| Respetado / Respetada | Que te tratan como a alguien que importa. Se nota sobre todo en cómo te hablan los días difíciles. |
| Seguro / Segura | Que podés equivocarte sin que eso te cueste caro. Contar un error no es jugarse el puesto. |
| Útil | Que lo que hacés le sirve a alguien. Que ves el efecto de tu trabajo en algún lado. |
| Valiente | Que decís lo que hay que decir. Se nota en las reuniones donde alguien nombra el problema real. |
| Valorado / Valorada | Que lo que aportás se nota y alguien lo dice. Tu trabajo aparece en la conversación cuando vos no estás. |

### 10.3 Lista no deseadas (30) — orden alfabético

| Palabra | Descripción |
|---|---|
| A la defensiva | Que estás cuidándote todo el tiempo. Cada pregunta suena a acusación. |
| Agotado / Agotada | Sin energía. No el cansancio de un día: el que no se resuelve durmiendo el fin de semana. |
| Ajeno / Ajena | Que esto no es tuyo. Se habla de «nosotros» y no te sentís parte de ese nosotros. |
| Ansioso / Ansiosa | Que la cabeza va más rápido que los hechos. Anticipás problemas que todavía no pasaron y que probablemente no pasen. |
| Asustado / Asustada | Miedo. A un jefe, a perder el trabajo, a que se note algo. |
| Avergonzado / Avergonzada | Que preferirías que no te hubieran visto. Un error, una pregunta, algo que dijiste. |
| Bloqueado / Bloqueada | Que algo te frena y no depende de vos. Esperás una firma, una decisión, un permiso. |
| Cerrado / Cerrada | Que te guardás lo que pensás. Ya calculaste que no vale la pena decirlo. |
| Con bronca | Enojo con algo o con alguien de acá. No es un exabrupto: es la señal de que algo se rompió. |
| Confundido / Confundida | Que no entendés qué se espera de vos. Cada uno te dice algo distinto. |
| Desanimado / Desanimada | Que se te fueron las ganas. Venías con entusiasmo y algo lo fue apagando. |
| Desbordado / Desbordada | Que no llegás. Que es más de lo que entra en el día. |
| En duda | Que dudás de que esto tenga sentido. Del proyecto, de la empresa, de por qué estás acá. |
| En la incertidumbre | Que no sabés qué va a pasar. Con el proyecto, con el equipo, con tu puesto. |
| Estancado / Estancada | Que hace meses estás en el mismo lugar. Nadie te frena: simplemente no pasa nada. |
| Frustrado / Frustrada | Que querés que algo avance y no avanza. Empujás, volvés a empujar, y sigue en el mismo lugar. |
| Impotente | Que nada de lo que hagas cambia algo. |
| Incapaz | Que esto te queda grande. No es que la tarea sea difícil: es que creés que no vas a poder. |
| Incómodo / Incómoda | La incomodidad que no lleva a ningún lado. La que solo desgasta. |
| Indiferente | Que a nadie le importa. O que a vos ya dejó de importarte. |
| Inferior | Que valés menos que el resto. Hay conversaciones donde ya sabés que tu opinión pesa menos. |
| Inquieto / Inquieta | La inquietud que no te deja parar. Ruido de fondo, sin dirección. |
| Inseguro / Insegura | Que dudás de vos, no de la tarea. La tarea la entendés; lo que no sabés es si estás a la altura. |
| Intimidado / Intimidada | Que hay alguien que con solo estar te achica. No hace falta que te diga nada. |
| Invisible | Que nadie se acuerda de que existís. No hay conflicto: hay ausencia. |
| Juzgado / Juzgada | Que te evalúan antes de escucharte. Ya sabés qué van a pensar antes de decir la primera palabra. |
| Ofendido / Ofendida | Que te faltaron el respeto. Puede haber sido un chiste; el efecto es el mismo. |
| Rebelde | La rebeldía que quema en vez de mover. Oponerse por oponerse, sin propuesta de fondo. |
| Solo / Sola | Que estás con esto vos y nadie más. Hay gente alrededor pero no te acompaña nadie. |
| Vigilado / Vigilada | Que te miran cada paso. No es que te acompañen: es que no confían. |

### 10.4 Notas de contenido para quien facilita

**Tres palabras están a propósito en los dos mazos.** *Incómodo*, *Inquieto* y *Rebelde* aparecen en ambos con descripciones distintas: el contexto define la valencia. No es un error de carga, y es uno de los mejores disparadores del mazo. Si alguien elige *Incómodo* en las dos listas, hay material para media hora.

**El mazo mezcla dos cosas y está bien.** La mayoría de las cartas deseadas son estados que se reciben (*Escuchado*, *Cuidado*, *Valorado*). Cinco son conductas propias (*Empático*, *Atento*, *Curioso*, *Valiente*, *Audaz*). Una consigna como «¿cómo querés sentirte?» calza raro con *Empático*. Conviene saberlo y nombrarlo antes de empezar si la consigna es sobre estados recibidos.

**Pares espejo.** Abierto ↔ Cerrado · Seguro ↔ Asustado · Acompañado ↔ Solo · Bienvenido ↔ Ajeno · Valorado ↔ Invisible · Libre ↔ Vigilado · Involucrado ↔ Impotente · Enérgico ↔ Agotado · Inspirado ↔ Desanimado · Respetado ↔ Ofendido. Cuando alguien elige los dos lados de un par, la conversación tiene entrada directa. **Es una nota para la persona que facilita; la aplicación no lo señala** — hacerlo sería interpretar, y eso está en la lista de lo que el producto no hace.

---

## 11. Etapas de construcción

Cada etapa termina en algo mostrable. No pasar a la siguiente sin cumplir la condición de salida.

**Etapa 1 — Datos y grilla.** Tipos, `emociones.json` con los 60 términos, grilla que renderiza el mazo alfabéticamente en la forma de trato elegida. Sin estado, sin selección.
*Listo cuando:* se ven las 30 palabras completas en un teléfono, en las dos formas, sin recortes.

**Etapa 2 — Selección.** Carta de dos zonas, carta abierta, contador, límite blando, bloqueo del botón de continuar.
*Listo cuando:* se puede elegir, quitar y leer sin errores; pasar del máximo bloquea el avance sin desmarcar nada.

**Etapa 3 — Recorrido y persistencia.** Las ocho pantallas, ruteo por hash, almacenamiento local, lectura de parámetros de la dirección.
*Listo cuando:* recargar en cualquier punto devuelve al mismo lugar con la misma selección.

**Etapa 4 — Compartir.** Texto con el formato exacto, imagen en lienzo con marca, interfaz nativa de compartir con respaldo, modo mostrar.
*Listo cuando:* la imagen llega bien a un grupo de WhatsApp desde un iPhone y desde un Android, y alguien lee las cartas desde metro y medio.

**Etapa 5 — Producción.** Aplicación web progresiva, íconos, dominio, prueba con datos móviles y en modo avión.
*Listo cuando:* funciona en modo avión después de una visita previa.

**Etapa 6 — Prueba real.** Una sesión con un equipo interno de DINAMIC antes de usarla con un cliente.

---

## 12. Lo que no se construye

- Sala de sesión en vivo, backend, base de datos, cuentas.
- Pantalla de facilitador, panel, generación de códigos QR.
- Conteo o agregación dentro de la aplicación.
- Forma de trato sin marca de género.
- Historial personal en el dispositivo.
- Mazos alternativos o personalizados por cliente.
- Cualquier idioma que no sea español rioplatense.
- Cualquier función que cruce datos de más de una sesión.

Las dos del medio están contempladas en el modelo de datos. El resto, no, y está bien.
