# Cómo contribuir

## El criterio

**Toda decisión que agregue una pieza a mantener está mal, aunque mejore la
experiencia.** No es una frase de efecto: es lo que hace que cualquier persona
de Dinamic pueda usar esta herramienta mañana sin pedirle permiso a nadie.

Antes de proponer algo, dos lecturas cortas:

- [Lo que no se construye](docs/producto/lo-que-no-se-construye.md)
- [El PRD](docs/producto/prd.md), que es la fuente de verdad

## Si venís a corregir contenido

No hace falta instalar nada ni saber programar. Está explicado paso a paso en
[cómo editar el mazo](docs/contenido/como-editar-el-mazo.md): se edita
`src/contenido/emociones.json` desde el navegador y se abre un pull request.

Las reglas de las descripciones están en la
[guía de redacción](docs/contenido/guia-de-redaccion.md).

## Si venís a tocar código

```bash
npm install
npm run dev
npm run verificar   # tipos + pruebas + compilación, lo mismo que corre en CI
```

Node 22.12 o mayor.

### Dónde va cada cosa

- Las **reglas del producto** van en `src/dominio/`, que no importa React y se
  prueba sin navegador. Si una regla vive en un componente, está en el lugar
  equivocado.
- Los **componentes** no deciden nada: reciben lo que tienen que mostrar.
- El **contenido** va en `src/contenido/`, nunca escrito dentro de un
  componente.

El mapa completo está en [arquitectura](docs/tecnica/arquitectura.md).

### Lo que se espera de un cambio

- Los tipos pasan y las pruebas también.
- Si el cambio toca `dominio/`, trae prueba.
- Si el cambio toca la interfaz, se probó en un teléfono real y en las dos
  formas de trato.
- Si el cambio se desvía del PRD, se anota en
  [decisiones/0006](docs/decisiones/0006-desvios-del-prd.md). Un desvío
  documentado es una decisión; uno sin documentar es un error.

### Estilo

No hay linter, a propósito
([decisión 0005](docs/decisiones/0005-sin-linter.md)). El código se escribe
en español —nombres de archivos, de funciones y de variables— igual que el
resto del repositorio, y los comentarios explican **por qué**, no qué.

## Lo que no se acepta

Cualquier cosa que:

- necesite un servidor;
- guarde o envíe datos de las personas a algún lado;
- cuente, agregue, promedie o grafique respuestas;
- use verde y rojo para distinguir los mazos;
- interprete la elección de alguien —incluido marcar los pares espejo—;
- sume emojis de caras, medidores, barras de progreso emocional o mensajes de
  ánimo automáticos.

No es rigidez: es que la herramienta se usa en una sala donde alguien va a
decir en voz alta que se siente *Invisible*. En el momento en que parece que
mide, la gente elige la respuesta correcta en vez de la propia y no queda nada
que conversar.

## Revisión

Los pull requests los revisa alguien de Dinamic. La verificación automática
—tipos, pruebas, compilación y la ruta base— corre sola y bloquea la
publicación si falla.

Al integrar a `main`, se publica solo.
