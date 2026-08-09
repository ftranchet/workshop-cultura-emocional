# Seguridad

## Qué superficie hay

Poca, a propósito. Es una aplicación estática publicada en GitHub Pages: sin
backend, sin base de datos, sin cuentas, sin sesión y sin ningún pedido de red
en tiempo de ejecución. Lo que alguien elige vive en el almacenamiento local
de su navegador y no sale de ahí salvo que la persona apriete «compartir».

No se recolectan datos personales, no hay analítica y no hay cookies de
terceros.

## Qué reportar

- Cualquier forma de ejecutar código a través de la aplicación, por ejemplo
  con un enlace preparado (los parámetros `c` y `n` son entrada de terceros).
- Cualquier forma de que un enlace haga que la aplicación envíe datos a algún
  lado.
- Un problema en las dependencias de compilación que afecte a lo publicado.

## Cómo

Escribinos a través de [dinamic.com.ar](https://www.dinamic.com.ar/) o abrí un
aviso privado desde la pestaña **Security → Report a vulnerability** del
repositorio. No abras un issue público con el detalle.

Respondemos dentro de los cinco días hábiles.

## Versiones

Se mantiene la última versión publicada. No hay versiones anteriores con
soporte: al integrar a `main` se publica, y el trabajador de servicio se
actualiza solo en la segunda carga.
