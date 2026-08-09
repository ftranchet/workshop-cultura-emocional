# 0001 — Sin backend, publicado en GitHub Pages

**Estado:** aceptada · **Fecha:** 2026-08-09

## Contexto

La herramienta tiene que poder usarla cualquier persona de Dinamic mañana, sin
pedirle permiso a nadie. No hay equipo de sistemas que la sostenga.

## Decisión

Sin backend, sin base de datos, sin cuentas, sin panel. Todo el estado vive en
el almacenamiento local del navegador. Se publica en GitHub Pages desde el
repositorio, con el flujo oficial de Actions.

Repositorio público, porque Pages gratuito lo requiere.

## Consecuencias

- No hay nada que monitorear, ni facturar, ni renovar.
- Las selecciones no se pueden recuperar: navegación privada o borrado de
  datos las hacen desaparecer. Es aceptable y está dicho en el producto.
- La agregación de respuestas la hace quien facilita, a mano, en el chat del
  equipo. La aplicación no cuenta nada.
- Los sesenta términos con sus descripciones quedan visibles y copiables. Esa
  curaduría es el activo del producto, no el código; la decisión se toma a
  conciencia y el contenido lleva licencia propia.
- Cualquier propuesta que agregue una pieza a mantener —aunque mejore la
  experiencia— se evalúa contra esta decisión primero.
