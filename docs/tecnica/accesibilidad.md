# Accesibilidad

Es una herramienta sobre sentirse incluido. La barra es más alta de lo
habitual, no más baja.

## Los compromisos

| | Cómo está resuelto |
|---|---|
| Contraste mínimo 4,5:1 en texto | Ver la tabla de los dos temas más abajo. |
| Contraste mínimo 3:1 en bordes de control | `--color-borde-control` da 3,5:1 en claro y 3,4:1 en oscuro. Los grises de `--color-linea` quedan solo para separadores decorativos, que no son controles. |
| Ningún estado codificado únicamente por color | La carta elegida suma relleno, tilde y borde más grueso. El contador pasado del máximo suma borde y un texto que dice cuántas sobran. |
| Objetivos táctiles de 44 px | El círculo de la carta tiene 44 × 44 px de área táctil aunque el círculo dibujado mida 24. Todos los botones tienen `min-height: 44px`. |
| Recorrido completo por teclado | Las dos zonas de la carta son botones reales, no `div` con `onClick`. |
| Foco visible en todo control | Contorno de 3 px en el color de acento del mazo, con separación. |
| La carta abierta atrapa el foco y cierra con `Escape` | Elemento `dialog` nativo con `showModal()`: la trampa de foco, el cierre con `Escape` y la devolución del foco al control que la abrió los hace el navegador. |
| El contador anuncia sus cambios | Región `aria-live="polite"` que dice «3 de 5 elegidas» y, si se pasó, cuántas sobran. |
| Texto que escala hasta 200 % | Todo en unidades relativas; la grilla usa `auto-rows-fr`, así que una palabra que pasa a dos líneas agranda la fila entera en lugar de recortarse. |
| `prefers-reduced-motion` | Regla global que baja las transiciones a 0,01 ms. |

## Contraste en los dos temas

El modo oscuro no baja la barra: se redefinen los tokens y se vuelve a
verificar. Todos los valores son sobre el fondo `--color-papel` de cada tema.

| Token | Claro | Oscuro | Mínimo |
|---|---|---|---|
| `--color-tinta` (texto) | 16,8:1 | 16,2:1 | 4,5:1 |
| `--color-tinta-suave` | 7,2:1 | 7,3:1 | 4,5:1 |
| `--color-borde-control` | 3,5:1 | 3,4:1 | 3:1 |
| `--color-arena-fuerte` (acento deseadas) | 5,7:1 | 9,8:1 | 4,5:1 |
| `--color-frio-fuerte` (acento no deseadas) | 7,0:1 | 9,8:1 | 4,5:1 |
| `--color-arena-borde` (borde de ficha) | 3,4:1 | 3,9:1 | 3:1 |
| `--color-frio-borde` (borde de ficha) | 3,5:1 | 3,3:1 | 3:1 |
| Tinta sobre `--superficie` (carta elegida) | 14,4:1 | 12,4:1 | 4,5:1 |

Los bordes de superficie del tema claro se oscurecieron al agregar el modo
oscuro: las fichas de la bandeja son controles, y con los valores originales
—`#DCC9A8` y `#C6D2DD`— su borde quedaba en 1,6:1 y 2,2:1 sobre papel. La
superficie de la carta elegida casi no se distingue del papel en tema claro,
así que ese borde es lo único que separa la ficha del fondo.

## Las dos zonas de la carta

Es la parte que define la calidad de la herramienta, porque seleccionar y leer
compiten por el mismo gesto.

| Zona | Gesto | Nombre accesible |
|---|---|---|
| La palabra, y todo el resto de la casilla | Toque | `Leer qué significa Escuchado` |
| El círculo de la esquina | Toque | `Elegir Escuchado` / `Quitar Escuchado`, con `aria-pressed` |

Los nombres son distintos a propósito: con lector de pantalla, dos controles
que se llamaran igual serían indistinguibles.

## Decisiones que valen la pena explicar

**El botón de continuar usa `aria-disabled`, no `disabled`.** Cuando alguien
se pasó del máximo, el botón dice `Sacá 2 para seguir`. Con `disabled` el
botón deja de ser alcanzable por teclado y quien navega así nunca lee la razón
por la que no avanza. Con `aria-disabled` sigue siendo alcanzable, se anuncia
como no disponible y su propio nombre explica qué hacer.

**La indicación de un solo uso se descarta con `click`, no con
`pointerdown`.** Al sacar el aviso la grilla sube; si el estado cambiara entre
apretar y soltar, el dedo terminaría sobre otra carta y el toque se perdería.
Con `click` el primer toque hace las dos cosas: elige y descarta el aviso.

**El modo mostrar usa negro puro sobre blanco puro** en lugar de la paleta de
la aplicación. Es el único lugar donde el requisito es literalmente «máximo
contraste» y se lee desde metro y medio.

**Las palabras largas se parten en dos líneas antes que achicarse hasta
desaparecer.** *En la incertidumbre* no entra en una línea en una grilla de
dos columnas en un teléfono. El requisito duro es que la palabra se vea
completa, sin recortes; el tamaño baja un escalón según el largo y, si aún así
no entra, pasa a dos líneas. Nunca hay puntos suspensivos.

## Cómo verificar

Automático no alcanza. La lista manual está en [pruebas](pruebas.md); lo
mínimo:

1. Recorrer las tres pantallas del ciclo solo con `Tab`, `Enter` y `Escape`.
2. Poner el navegador en 200 % y comprobar que la grilla no se rompe ni
   recorta.
3. Con VoiceOver o TalkBack, tocar una carta y comprobar que se distingue
   `Leer qué significa…` de `Elegir…`.
4. Poner el sistema en «reducir movimiento» y comprobar que abrir la carta no
   anima.
5. Mirar la pantalla en escala de grises: todos los estados tienen que seguir
   distinguiéndose.
