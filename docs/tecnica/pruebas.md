# Pruebas

## Automáticas

```bash
npm run verificar   # tipos + pruebas + compilación
```

Las pruebas viven en `src/dominio/__pruebas__/` y corren en Node, sin
navegador. Cubren lo que puede romperse en silencio:

| Archivo | Qué protege |
|---|---|
| `emociones.prueba.ts` | Sesenta términos, treinta por mazo, sin identificadores repetidos, prefijo correcto, invariables coherentes, las tres palabras que están en los dos mazos, descripciones sin marca de género y de dos oraciones como máximo. Orden alfabético con `localeCompare('es')`, igual en las dos formas de trato. |
| `compartir.prueba.ts` | El formato exacto del texto compartido, la omisión de la consigna vacía, la línea de distribución, el tamaño de palabra adaptativo. El corte de líneas del lienzo: por espacios, y por caracteres cuando una palabra no entra. |
| `seleccion.prueba.ts` | Qué está elegido en un mazo y en qué orden, las palabras propias mezcladas entre las demás, el límite de tres por mazo, el rechazo de repetidas sin importar mayúsculas ni acentos. |
| `tema.prueba.ts` | Automático sigue al sistema; una elección explícita le gana. |
| `coherencia.prueba.ts` | Los literales que viven en más de un archivo: la ruta base, la clave y los colores del tema en `index.html`, la paleta del lienzo, las claves de almacenamiento documentadas. |
| `enlace.prueba.ts` | Lectura de `c` y `n` antes y después del `#`, valores inválidos ignorados, recorte a 140 caracteres, ida y vuelta con `construirEnlace`. |
| `almacenamiento.prueba.ts` | Que una selección guardada por otra versión se descarte en lugar de romper, que se tiren los identificadores inexistentes o de otro mazo, el límite de tres comodines por mazo, el tema guardado. |
| `ruteo.prueba.ts` | Las ocho rutas, la consulta ignorada, la caída a bienvenida ante cualquier dirección desconocida, y qué pantallas cuentan como progreso. |

No hay pruebas de componentes. La lógica que importa está en `dominio/`, que
no importa React justamente para poder probarse así.

## Manuales

Lo que no se automatiza y hay que mirar antes de una sesión con un cliente.

### Contenido y grilla

- [ ] Las treinta palabras de cada mazo se ven **completas, sin recortes**, en
      un teléfono angosto (390 px). El caso de prueba es
      **En la incertidumbre**.
- [ ] Lo mismo en las dos formas de trato.
- [ ] El orden es alfabético y **el mismo** en las dos formas.
- [ ] Con el texto del navegador al 200 %, la grilla sigue entera.

### Selección

- [ ] Tocar la palabra abre la carta; tocar el círculo elige sin abrir nada.
- [ ] El primer toque de la sesión, el que descarta la indicación, **también
      hace lo suyo**: elige o abre.
- [ ] El contador refleja el estado en el momento.
- [ ] Pasarse del máximo **no desmarca nada**; el botón dice
      `Sacá N para seguir` y no deja avanzar.
- [ ] Se puede continuar con cero, con la confirmación suave.
- [ ] Volver del segundo mazo al primero no pierde lo elegido.
- [ ] Cambiar de pantalla empieza arriba, no en la mitad de la página.
- [ ] Cerrar la carta abierta devuelve a la grilla en la misma posición de
      barrido.

### Persistencia

- [ ] Recargar en cualquier punto devuelve al mismo lugar con la misma
      selección.
- [ ] Volver a abrir el enlace pelado con una selección a medias ofrece
      `Seguir donde quedaste`, y el botón **no desaparece** después de un
      instante.
- [ ] Configuración vuelve exactamente a la pantalla desde la que se abrió.
- [ ] Bloquear el teléfono y volver no pierde nada.
- [ ] En navegación privada la aplicación **funciona igual**, aunque no
      recuerde entre pestañas.
- [ ] `Borrar mis datos` borra selección, trato, indicación y apariencia.

### Compartir

- [ ] El texto sale con el formato exacto, con y sin consigna.
- [ ] En un iPhone, `Compartir texto` abre la hoja del sistema; en un
      navegador de escritorio, copia y muestra `Copiado`.
- [ ] La imagen se ve en pantalla apenas se entra a la pantalla de cartas.
- [ ] **La imagen llega bien a un grupo de WhatsApp desde un iPhone y desde un
      Android.** Es la condición de salida de la etapa 4 y no hay forma de
      verificarla en un emulador.
- [ ] En un navegador sin `navigator.share`, la imagen se descarga.
- [ ] Los comodines aparecen en el texto y en la imagen tal como se
      escribieron.
- [ ] **Peor caso de la imagen:** consigna de 140 caracteres sin espacios,
      cinco por mazo y tres palabras propias de 40 letras. Nada se sale del
      lienzo ni se mete debajo del pie de marca.

### Apariencia

- [ ] Con el teléfono en oscuro, la aplicación abre oscura **sin destello
      blanco**.
- [ ] Forzar `Claro` con el sistema en oscuro sobrevive a una recarga, también
      sin destello.
- [ ] En `Automático`, cambiar el tema del sistema con la aplicación abierta
      la cambia en el momento.
- [ ] La imagen compartida sale clara en los dos temas.
- [ ] Los dos mazos se siguen distinguiendo por temperatura y **no** por verde
      y rojo.

### Modo mostrar

- [ ] **Alguien lee las cartas desde metro y medio.** Con una persona real, a
      esa distancia.
- [ ] En tema oscuro sale blanco sobre negro, y en claro negro sobre blanco.
- [ ] Funciona horizontal y vertical.
- [ ] Un toque en cualquier lado vuelve.

### Producción

- [ ] Con datos móviles, la primera carga entra en tiempo razonable.
- [ ] **En modo avión, después de una visita previa, la aplicación abre y
      funciona.** Condición de salida de la etapa 5.
- [ ] El ícono se ve bien al agregar a la pantalla de inicio, en iOS y en
      Android.
- [ ] Un enlace con `?c=` y `?n=` llega prellenado y editable.
- [ ] Un enlace con parámetros basura **no rompe nada**.

### Accesibilidad

La lista está en [accesibilidad](accesibilidad.md#cómo-verificar).

## La prueba que no reemplaza ninguna

Una sesión con un equipo interno de Dinamic antes de usarla con un cliente.
