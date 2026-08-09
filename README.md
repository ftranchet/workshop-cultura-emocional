# Workshop de cultura emocional

Selector de emociones para conversaciones de equipo. Una persona abre un
enlace, recorre dos listas —emociones que quiere sentir y emociones que no—,
elige hasta tres o hasta cinco de cada una y comparte lo elegido como texto o
como imagen. Quien facilita junta lo que llegó al chat y lo lleva a la
conversación.

**La aplicación:** <https://ftranchet.github.io/workshop-cultura-emocional/>

Sin backend, sin base de datos, sin cuentas, sin panel. Todo lo que se elige
vive en el navegador de quien lo elige. Nada se envía a Dinamic.

---

## Qué hay acá

| Carpeta | Qué contiene |
|---|---|
| `src/contenido/` | Los sesenta términos con sus descripciones y las ocho consignas de ejemplo. Es el activo del producto. |
| `src/dominio/` | Reglas, almacenamiento, lectura de la dirección, armado de lo compartido. No importa nada de React y se prueba sin navegador. |
| `src/componentes/` | Carta, grilla, carta abierta, contador, bandeja. |
| `src/pantallas/` | Las ocho pantallas. |
| `docs/` | Producto, contenido, facilitación, técnica y decisiones. Empezá por [`docs/README.md`](docs/README.md). |
| `herramientas/` | Generación de íconos. Se corre a mano, cada tanto. |

## Cómo se trabaja

```bash
npm install
npm run dev        # servidor de desarrollo
npm run verificar  # tipos + pruebas + compilación: lo mismo que corre en CI
```

| Comando | Qué hace |
|---|---|
| `npm run dev` | Levanta la aplicación en desarrollo. |
| `npm run build` | Verifica tipos y compila a `dist/`. |
| `npm run preview` | Sirve `dist/` con la ruta base real, que es donde aparecen los errores de publicación. |
| `npm run tipos` | `tsc --noEmit`. |
| `npm run prueba` | Pruebas del dominio con Vitest. |
| `npm run iconos` | Regenera los PNG de `public/` a partir de `herramientas/generar-iconos.mjs`. |

Node 22.12 o mayor.

## Cómo se publica

Se empuja a `main` y GitHub Actions publica. Nada más: ni `gh-pages`, ni
subir carpetas a mano, ni certificados que renovar.

La primera vez hay que dejar la publicación configurada:
**Settings → Pages → Source: GitHub Actions**. El detalle completo, y qué
mirar cuando la página sale en blanco, está en
[`docs/tecnica/despliegue.md`](docs/tecnica/despliegue.md).

## Editar el mazo

Cambiar una descripción es editar `src/contenido/emociones.json` y abrir un
pull request. No hace falta saber programar. Las reglas de redacción y el paso
a paso están en
[`docs/contenido/como-editar-el-mazo.md`](docs/contenido/como-editar-el-mazo.md).

## Para quien facilita

La aplicación no tiene pantalla de facilitador ni panel: quien facilita dice
la consigna, indica si son tres o cinco y junta lo que la gente comparte en el
chat. Cómo llevar una sesión está en
[`docs/facilitacion/guia-de-facilitacion.md`](docs/facilitacion/guia-de-facilitacion.md).

## Sobre los datos

- No hay cuentas ni pedido de datos personales.
- La selección y la preferencia de trato viven en el almacenamiento local del
  navegador. Se borran desde Configuración.
- No hay analítica, ni cookies de terceros, ni pedidos de red en tiempo de
  ejecución. Después de la primera carga funciona en modo avión.
- Compartir es siempre una acción de la persona: la aplicación no envía nada
  por su cuenta.

## Licencia

Código bajo [licencia MIT](LICENSE).

El contenido de `src/contenido/` —los sesenta términos con sus
descripciones— es de Dinamic y se comparte bajo
[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es).
El repositorio es público porque GitHub Pages gratuito lo requiere; esa
curaduría, no el código, es el activo del producto.

---

En [DINAMIC](https://www.dinamic.com.ar/) ayudamos a las personas y
organizaciones a crecer de manera sostenida.
