# Arquitectura

Vite + React + TypeScript + Tailwind. Contenido en archivos JSON del
repositorio. Estado en el almacenamiento local del navegador. Sin backend, sin
analítica, sin cookies de terceros, sin dependencias externas en tiempo de
ejecución.

## El mapa

```
src/
  main.tsx                  monta la aplicación
  App.tsx                   ruta → pantalla, y el único que escribe `paso`
  estilos.css               tokens de los dos temas
  contenido/
    emociones.json          60 términos
    consignas.json          8 ejemplos
  dominio/                  sin React, se prueba sin navegador
    tipos.ts
    constantes.ts           URL_APP, versión, límites, colores de barra
    emociones.ts            carga del contenido y orden alfabético
    seleccion.ts            qué está elegido, cuántas y cuáles se comparten
    almacenamiento.ts       lectura, escritura, validación
    enlace.ts               lectura de parámetros de la dirección
    ruteo.ts                hash ↔ pantalla ↔ paso
    tema.ts                 resolución de claro / oscuro / automático
    compartir.ts            armado del texto y dibujo de la imagen
    __pruebas__/
  estado/
    contexto.tsx            el único estado compartido
    ruta.ts                 hook de ruteo por hash
    tema.ts                 aplica el tema resuelto al documento
  componentes/
    Carta.tsx  GrillaCartas.tsx  CartaAbierta.tsx  Contador.tsx
    Bandeja.tsx  CartaComodin.tsx  Confirmacion.tsx  Boton.tsx
    BotonConfig.tsx  BotonVolver.tsx  PieDinamic.tsx
  pantallas/
    Trato.tsx  Bienvenida.tsx  Consigna.tsx  Seleccion.tsx
    Cartas.tsx  Mostrar.tsx  Config.tsx
```

**`dominio/` no importa nada de React.** Es la parte que se prueba sin
navegador y donde están todas las decisiones que importan: qué es un
identificador válido, cómo se ordena, qué pasa con un enlace mal formado, cómo
se arma el texto que se comparte. Si una regla del producto vive en un
componente, está en el lugar equivocado.

`Seleccion.tsx` es una sola pantalla que se renderiza dos veces, una por mazo.
Las pantallas 5.3 y 5.4 del PRD son la misma con distinto contenido; separarlas
duplicaría la parte difícil.

## Estado

Un solo contexto (`estado/contexto.tsx`) con tres cosas: la preferencia de
trato, la de apariencia y la selección en curso. Todo lo demás es local a la
pantalla.

El contexto **guarda** el estado; no decide nada sobre él. Qué está elegido en
un mazo, en qué orden, cuántas son y si una palabra propia se puede agregar
son reglas de producto y viven en `dominio/seleccion.ts`, donde se prueban sin
navegador.

**`paso` lo escribe un solo lugar: `App.tsx`**, a partir de la ruta. Las
pantallas navegan y nada más. Cuando lo escribían también las pantallas, la
bienvenida terminaba pisando el paso guardado y el botón
`Seguir donde quedaste` no aparecía nunca.

```ts
type Seleccion = {
  version: 1;
  consigna: string;        // puede ser cadena vacía
  max: 3 | 5;
  deseadas: string[];      // ids
  noDeseadas: string[];
  comodines: Comodin[];
  paso: "bienvenida" | "consigna" | "deseadas" | "noDeseadas" | "cartas";
  actualizado: string;     // ISO
};
```

**Regla crítica:** los identificadores son únicos por lista, no por palabra.
*Incómodo*, *Inquieto* y *Rebelde* existen en las dos listas con descripciones
distintas y no se fusionan nunca.

**No hay campo de familia ni de orden.** El orden se calcula al vuelo,
alfabéticamente, sobre la forma de trato elegida. Como masculino y femenino
difieren solo en la terminación, el orden es el mismo en los dos casos: la
grilla se ve igual en todos los teléfonos de la sala.

## Almacenamiento local

| Clave | Contenido |
|---|---|
| `dinamic.emociones.trato.v1` | `"m"` o `"f"` |
| `dinamic.emociones.actual.v1` | objeto `Seleccion` |
| `dinamic.emociones.pista.v1` | `"1"` cuando ya se mostró la indicación de un solo uso |
| `dinamic.emociones.tema.v1` | `"claro"` u `"oscuro"`. Ausente significa automático |
| `dinamic.emociones.historial.v1` | reservada — [v2] |

Toda lectura pasa por `almacenamiento.ts`, valida `version` y descarta lo que
no entiende en lugar de romper: identificadores inexistentes, del mazo
equivocado o repetidos se tiran; un `max` que no sea 3 o 5 vuelve a 5; un
`paso` desconocido vuelve a `bienvenida`.

La escritura va con `try/catch` y con una copia en memoria: en navegación
privada de algunos navegadores el almacenamiento falla y la aplicación tiene
que seguir funcionando igual, en memoria, hasta que se cierre la pestaña.

## Parámetros de la dirección

`#/?c=<consigna>&n=3`

| Parámetro | Valores | Por defecto |
|---|---|---|
| `c` | consigna codificada, máx. 140 caracteres | vacío |
| `n` | `3` o `5` | `5` |

Valores inválidos se ignoran. Nunca romper por un enlace mal formado. Son
**prellenado editable**, no configuración impuesta: se aplican al cargar
mientras no haya nada elegido todavía; una vez que la persona empezó a elegir,
lo que decidió le gana a lo que dice la dirección.

Se leen los dos lugares donde pueden aparecer —antes y después del `#`—
porque los clientes de chat recortan direcciones de maneras creativas.

## Compartir

`compartir.ts` tiene dos mitades:

**Puras** (`textoCompartido`, `tamanoDePalabra`), probadas con Vitest. El
formato del texto es fijo y las etiquetas `Quiero sentirme:` y
`No quiero sentirme:` son literales: es lo que permite juntar quince mensajes
y contarlos después sin ambigüedad.

**Del navegador** (`dibujarImagen`, `compartirTexto`, `compartirImagen`).
La imagen se dibuja con la interfaz de lienzo, sin biblioteca externa
—ver [decisión 0003](../decisiones/0003-imagen-con-lienzo.md)— y hay que
esperar `document.fonts.ready` antes de dibujar o el texto sale con la
tipografía equivocada.

Se usa `navigator.share` cuando existe, con respaldo a portapapeles para el
texto y a descarga para la imagen. Además la imagen queda visible en la
pantalla de cartas: es lo que hace que el camino nunca falle, porque siempre
se puede mantener presionado y guardar.

## Aplicación web progresiva

Funciona sin conexión después de la primera carga. Todo el contenido va
empaquetado; no se pide nada en ejecución. El trabajador de servicio se genera
con `vite-plugin-pwa` en modo de actualización automática, porque las
descripciones se van a seguir editando y una persona con la versión vieja en
caché no se entera hasta que el trabajador se renueve.

`start_url` y `scope` son iguales a la ruta base. Si no, el trabajador de
servicio registra fuera de alcance y la aplicación no funciona sin conexión.

## Los tres literales duplicados

Hay tres cosas que, por necesidad, viven en más de un archivo:

| Qué | Dónde | Por qué no se puede unificar |
|---|---|---|
| La ruta base | `vite.config.ts` y dentro de `URL_APP` | Vite la resuelve al compilar |
| La clave del tema y los colores de barra | `index.html` y `dominio/` | El script de arranque corre antes de que exista un módulo que importar |
| La paleta clara | `estilos.css` y `dominio/compartir.ts` | El lienzo no lee CSS |

Ninguna se puede eliminar; las tres están vigiladas por
`dominio/__pruebas__/coherencia.prueba.ts`, que falla si se separan. Sin esas
pruebas la divergencia es silenciosa: el tema deja de recordarse, la página
sale en blanco al publicar o la imagen compartida deja de parecerse a la
pantalla.

## Apariencia

Los dos temas son el mismo diseño con otros valores: `estilos.css` tiene un
único bloque `:root[data-tema="oscuro"]` con quince variables y ningún
componente sabe que existe un segundo tema. El detalle y lo que
deliberadamente **no** cambia —la imagen compartida— están en la
[decisión 0007](../decisiones/0007-modo-oscuro.md).

## Una sola dirección escrita

`URL_APP`, en `src/dominio/constantes.ts`. La usan el texto y la imagen
compartidos. Si algún día hay dominio propio: se cambia esa constante, `base`
en `vite.config.ts` y se agrega un archivo `CNAME`. Nada más.

## Lo que no hay, a propósito

- **Enrutador.** Ocho pantallas y un `hashchange`.
- **Biblioteca de estado.** Un contexto y `useState`.
- **Biblioteca de captura de pantalla.** Peso, riesgo de render y una
  dependencia más.
- **Fuentes web.** Tipografía del sistema: es la única forma de que la primera
  carga no dependa de una red ajena.
- **Linter.** Ver [decisión 0005](../decisiones/0005-sin-linter.md).
