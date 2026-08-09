# Despliegue

GitHub Pages y nada más. Se publica desde el repositorio. Sin dominio propio,
sin registros de nombres de dominio, sin proveedor de red de distribución, sin
certificados que renovar, sin nada que le tengamos que pedir a nadie.

**Dirección:** <https://ftranchet.github.io/workshop-cultura-emocional/>

## Configuración

Ninguna. El flujo usa `actions/configure-pages` con `enablement: true`, que
habilita Pages y lo deja en modo Actions la primera vez que corre.

Dos condiciones que sí hay que cumplir:

- **La rama por defecto tiene que ser `main`**, que es la que dispara la
  publicación (Settings → General → Default branch).
- **El repositorio tiene que ser público.** Pages gratuito lo requiere.

No hace falta rama `gh-pages` ni nada más.

Si alguna vez la publicación falla con `Get Pages site failed`, es que
`enablement` quedó en `false`: se habilita a mano desde
**Settings → Pages → Build and deployment → Source: GitHub Actions** y vuelve
a andar.

## Cómo funciona

`.github/workflows/publicar.yml` corre en cada empujón a `main`:

1. `npm ci`
2. `npm run tipos` — `tsc --noEmit`
3. `npm run prueba` — Vitest
4. `npm run build` — `dist/`
5. Sube `dist/` como artefacto de Pages y despliega

Si los tipos o las pruebas fallan, no se publica.

También se puede disparar a mano desde la pestaña **Actions**
(*workflow_dispatch*), que sirve para volver a publicar sin cambiar código.

## Las cinco cosas que hay que respetar

Están todas resueltas en el repositorio. Se listan porque son las que se
rompen cuando alguien toca la configuración sin saber por qué estaba así.

**1. `base` en `vite.config.ts`.**

```ts
const BASE = "/workshop-cultura-emocional/";
```

Es el error número uno al publicar una aplicación de Vite en GitHub Pages: el
valor por defecto es `/`, la página carga en blanco y todos los archivos dan
404. Tiene que coincidir con el nombre del repositorio, con barra al principio
y al final.

**2. Ninguna ruta absoluta que empiece con `/`** en código, hojas de estilo ni
manifiesto. Todo relativo o construido sobre `import.meta.env.BASE_URL`. En
`index.html` los recursos van como `./favicon.svg`, no `/favicon.svg`.

**3. Ruteo por hash.** GitHub Pages no reescribe rutas: cualquier dirección
que no sea un archivo real devuelve 404. Con hash no hace falta el truco del
`404.html`. Ver [decisión 0002](../decisiones/0002-ruteo-por-hash.md).

**4. `start_url` y `scope` iguales a la ruta base** en el manifiesto, o el
trabajador de servicio registra fuera de alcance y la aplicación no funciona
sin conexión.

**5. `.nojekyll` en la raíz publicada.** Está en `public/`, así que Vite lo
copia a `dist/`. Cuesta cero y evita que se ignoren carpetas que empiezan con
guion bajo.

## Verificar antes de empujar

```bash
npm run build
npm run preview
```

`preview` sirve `dist/` en la ruta base real
(`http://localhost:4173/workshop-cultura-emocional/`). Es el único lugar donde
aparecen los errores de publicación antes de que aparezcan en producción.
`npm run dev` **no** los muestra.

Después de publicar, revisar:

- La página carga y no queda en blanco.
- La consola no tiene 404 de `assets/`.
- `#/config` abre directo, sin pasar por la portada.
- Con el modo avión, después de una visita previa, la aplicación sigue
  abriendo.

## Si la página sale en blanco

Casi siempre es la ruta base. Abrí la consola: si los archivos de `assets/`
dan 404 y las direcciones no empiezan con `/workshop-cultura-emocional/`,
`base` está mal.

Segundo sospechoso: el trabajador de servicio con una versión vieja en caché.
Está en modo de actualización automática, así que se resuelve solo en la
segunda carga; para forzarlo, en las herramientas del navegador
**Application → Service workers → Unregister** y recargar.

## Si algún día hay dominio propio

Tres cambios y nada más:

1. `BASE` en `vite.config.ts` pasa a `"/"`.
2. `URL_APP` en `src/dominio/constantes.ts` pasa al dominio nuevo.
3. Un archivo `CNAME` en `public/` con el dominio.

Es a propósito que sean tres y estén todos escritos acá.
