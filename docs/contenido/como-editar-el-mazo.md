# Cómo editar el mazo

Corregir una descripción no requiere saber programar ni instalar nada. Se edita
un archivo desde el navegador, se abre un pull request y GitHub publica solo
cuando alguien lo aprueba y se integra.

## El archivo

`src/contenido/emociones.json`. Sesenta entradas, todas con esta forma:

```json
{
  "id": "des-escuchado",
  "mazo": "deseadas",
  "invariable": false,
  "formas": { "m": "Escuchado", "f": "Escuchada" },
  "descripcion": "Lo que decís es tenido en cuenta. Se nota cuando una idea tuya modifica decisiones."
}
```

| Campo | Qué es |
|---|---|
| `id` | Identificador único. `des-` para deseadas, `nod-` para no deseadas. **No se cambia nunca**: es lo que está guardado en el teléfono de la gente. |
| `mazo` | `deseadas` o `noDeseadas`. |
| `invariable` | `true` si la palabra no cambia de forma (*Libre*, *Audaz*, *Con bronca*). |
| `formas` | La palabra en las dos formas de trato. En las invariables, el mismo valor en las dos. |
| `descripcion` | Una o dos oraciones, sin marca de género. Ver la [guía de redacción](guia-de-redaccion.md). |

No hay campo de familia ni de orden: el orden se calcula al vuelo,
alfabéticamente, sobre la forma de trato elegida.

## Cambiar una descripción, paso a paso

1. Abrí
   [`src/contenido/emociones.json`](../../src/contenido/emociones.json) en
   GitHub.
2. Tocá el lápiz (**Edit this file**).
3. Buscá la palabra y cambiá el texto de `descripcion`. Cuidado con las
   comillas: el texto va entre `"` y adentro no puede haber `"` sin escapar.
4. Abajo, elegí **Create a new branch for this commit and start a pull
   request**.
5. Contá en una línea qué cambiaste y por qué.

La verificación automática corre sola sobre el pull request. Si el archivo
quedó mal formado o la descripción rompe alguna regla, aparece en rojo antes
de que nadie lo lea.

## Agregar o sacar una palabra

Se puede, pero no es un cambio de contenido: es un cambio de producto.
Treinta y treinta no es un número decorativo —es lo que entra en un barrido
razonable en un teléfono— y las dos listas están pensadas como pares espejo.

Si igual hay que hacerlo:

- El `id` nuevo se arma con el prefijo del mazo y la palabra en masculino, sin
  acentos ni espacios: `des-agradecido`, `nod-en-la-incertidumbre`.
- Hay que actualizar la prueba que verifica que son sesenta términos, treinta
  por mazo (`src/dominio/__pruebas__/emociones.prueba.ts`). Que la prueba falle
  es a propósito: obliga a que el cambio sea deliberado.
- Sacar una palabra deja huérfanas las selecciones guardadas que la
  contenían. No rompe nada —`almacenamiento.ts` descarta los identificadores
  que ya no existen—, pero alguien puede perder una carta elegida.

## Editar las consignas de ejemplo

`src/contenido/consignas.json`, mismo procedimiento. Son ocho disparadores:
lo interesante casi siempre es la consigna que arma quien facilita para ese
equipo y ese día, así que la lista no necesita crecer.

## Qué se verifica solo

- Que sean sesenta términos, treinta por mazo.
- Que no haya identificadores repetidos y que el prefijo coincida con el mazo.
- Que las invariables tengan el mismo valor en las dos formas y las variables,
  valores distintos.
- Que las tres palabras que están en los dos mazos sigan estando, con
  descripciones distintas.
- Que ninguna descripción tenga barras (`/`) ni marcas del tipo `o(a)`, y que
  no pase de dos oraciones.

Lo que no se verifica solo —si la descripción dice algo verdadero, si suena
bien en voz alta— lo mira quien revisa el pull request.
