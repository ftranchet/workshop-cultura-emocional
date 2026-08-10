import {
  DOMINIO_DINAMIC,
  ETIQUETA_DESEADAS,
  ETIQUETA_NO_DESEADAS,
  FUENTE_LIENZO,
  LIENZO_ALTO,
  LIENZO_ANCHO,
  PIE_COMPARTIR,
} from "./constantes";

export type DatosCompartir = {
  consigna: string;
  /** Palabras ya resueltas en la forma de trato elegida, comodines incluidos. */
  deseadas: string[];
  noDeseadas: string[];
};

/* ================================================================== texto */

/**
 * Formato exacto y fijo. Las etiquetas `Quiero sentirme:` y
 * `No quiero sentirme:` son literales: es lo que permite que quince mensajes
 * distintos se junten y se cuenten después sin ambigüedad.
 *
 * La primera línea es la consigna, si se completó. Si no, se omite junto con
 * la línea en blanco. Un bloque sin palabras tampoco se imprime: una etiqueta
 * vacía ensucia el conteo en lugar de ayudarlo.
 */
export function textoCompartido(datos: DatosCompartir): string {
  const bloques: string[] = [];

  const consigna = datos.consigna.trim();
  if (consigna) bloques.push(consigna);

  if (datos.deseadas.length > 0) {
    bloques.push(`${ETIQUETA_DESEADAS}:\n${datos.deseadas.join(", ")}`);
  }
  if (datos.noDeseadas.length > 0) {
    bloques.push(`${ETIQUETA_NO_DESEADAS}:\n${datos.noDeseadas.join(", ")}`);
  }

  bloques.push(PIE_COMPARTIR);

  return bloques.join("\n\n");
}

/* ================================================================ imagen */

/** Tamaño de palabra adaptativo, según el total de palabras entre los dos mazos. */
export function tamanoDePalabra(total: number): number {
  if (total <= 6) return 56;
  if (total <= 10) return 44;
  if (total <= 16) return 36;
  return 30;
}

/**
 * La imagen se dibuja siempre en tema claro, incluso con la aplicación en
 * oscuro: es un artefacto que va a un chat donde se juntan las de todos.
 *
 * Estos valores son, uno a uno, los tokens claros de estilos.css. La
 * duplicación es inevitable —el lienzo no lee CSS— pero está vigilada por
 * `coherencia.prueba.ts`: si alguien cambia la paleta y no toca esto, la
 * prueba falla en vez de dejar que la imagen se separe de la aplicación.
 */
export const COLORES_LIENZO = {
  papel: "#fbf9f5",
  tinta: "#1c1a17",
  tintaSuave: "#5a544c",
  /** Arena tibia. */
  superficieDeseadas: "#f2e8d8",
  bordeDeseadas: "#a8834f",
  /** Gris azulado frío. Nunca verde y rojo: convierten «Con bronca» en error. */
  superficieNoDeseadas: "#e7ecf2",
  bordeNoDeseadas: "#74899b",
  linea: "#d9d2c7",
};

const MARGEN = 72;
const ANCHO_UTIL = LIENZO_ANCHO - MARGEN * 2;
const RELLENO_PANEL = 40;

/** Mide con la fuente que tenga puesta el contexto en ese momento. */
export type Medidor = (texto: string) => number;

/**
 * Parte un texto en líneas que entran en `anchoMaximo`.
 *
 * Corta por espacios y, cuando una sola palabra no entra, **por caracteres**.
 * Sin eso, una consigna larga sin espacios o un comodín de cuarenta letras se
 * dibujan fuera del panel y se van del lienzo: la imagen que llega al chat
 * queda cortada por el borde.
 */
export function partirEnLineas(
  medir: Medidor,
  texto: string,
  anchoMaximo: number,
): string[] {
  const lineas: string[] = [];
  let actual = "";

  const cortarPorCaracteres = (palabra: string): string => {
    let resto = palabra;
    while (resto.length > 1 && medir(resto) > anchoMaximo) {
      let corte = 1;
      while (corte < resto.length && medir(resto.slice(0, corte + 1)) <= anchoMaximo) {
        corte += 1;
      }
      lineas.push(resto.slice(0, corte));
      resto = resto.slice(corte);
    }
    return resto;
  };

  for (const palabra of texto.split(" ").filter(Boolean)) {
    const tentativa = actual ? `${actual} ${palabra}` : palabra;
    if (medir(tentativa) <= anchoMaximo) {
      actual = tentativa;
      continue;
    }
    if (actual) {
      lineas.push(actual);
      actual = "";
    }
    actual = medir(palabra) > anchoMaximo ? cortarPorCaracteres(palabra) : palabra;
  }
  if (actual) lineas.push(actual);

  return lineas;
}

/**
 * Une las palabras para el panel dejando el separador pegado a la palabra que
 * lo precede, así nunca queda un «·» solo al principio de una línea.
 */
export function unirPalabras(palabras: string[]): string {
  return palabras.map((p, i) => (i < palabras.length - 1 ? `${p} ·` : p)).join(" ");
}

function dibujarLineas(
  ctx: CanvasRenderingContext2D,
  lineas: string[],
  x: number,
  y: number,
  alturaLinea: number,
): number {
  let cursor = y;
  for (const linea of lineas) {
    ctx.fillText(linea, x, cursor);
    cursor += alturaLinea;
  }
  return cursor;
}

function rectanguloRedondeado(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  ancho: number,
  alto: number,
  radio: number,
): void {
  ctx.beginPath();
  ctx.moveTo(x + radio, y);
  ctx.arcTo(x + ancho, y, x + ancho, y + alto, radio);
  ctx.arcTo(x + ancho, y + alto, x, y + alto, radio);
  ctx.arcTo(x, y + alto, x, y, radio);
  ctx.arcTo(x, y, x + ancho, y, radio);
  ctx.closePath();
}

function fuente(peso: number, tamano: number): string {
  return `${peso} ${tamano}px ${FUENTE_LIENZO}`;
}

/**
 * Se dibuja con la interfaz de lienzo del navegador, sin biblioteca externa.
 * El diseño es fijo y simple; una biblioteca de captura agrega peso, riesgo de
 * render y una dependencia que mantener.
 *
 * Hay que esperar `document.fonts.ready` antes de dibujar o el texto sale con
 * la tipografía equivocada.
 */
export async function dibujarImagen(
  datos: DatosCompartir,
  lienzo?: HTMLCanvasElement,
): Promise<HTMLCanvasElement> {
  if (typeof document !== "undefined" && document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      /* si falla, se dibuja igual con la tipografía del sistema */
    }
  }

  const canvas = lienzo ?? document.createElement("canvas");
  canvas.width = LIENZO_ANCHO;
  canvas.height = LIENZO_ALTO;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("No se pudo obtener el contexto del lienzo.");

  ctx.textBaseline = "top";
  ctx.fillStyle = COLORES_LIENZO.papel;
  ctx.fillRect(0, 0, LIENZO_ANCHO, LIENZO_ALTO);

  const medir = (texto: string) => ctx.measureText(texto).width;
  const altoPie = 150;
  const separacion = 32;
  const altoLineaConsigna = 52;
  const MARGEN_ARRIBA = 96;

  /* --- medición --------------------------------------------------------- */

  const consigna = datos.consigna.trim();
  let consignaLineas: string[] = [];
  if (consigna) {
    ctx.font = fuente(500, 38);
    consignaLineas = partirEnLineas(medir, consigna, ANCHO_UTIL);
  }
  const altoConsigna =
    consignaLineas.length > 0 ? consignaLineas.length * altoLineaConsigna + 44 : 0;
  const disponible = LIENZO_ALTO - altoPie - MARGEN_ARRIBA - altoConsigna;

  type Panel = { lineas: string[]; alto: number };

  const medirPanel = (palabras: string[], tamano: number, alto: number): Panel => {
    if (palabras.length === 0) return { lineas: [], alto: 0 };
    ctx.font = fuente(700, tamano);
    const lineas = partirEnLineas(
      medir,
      unirPalabras(palabras),
      ANCHO_UTIL - RELLENO_PANEL * 2,
    );
    // relleno + etiqueta (30px + 22 de aire) + palabras + relleno
    return { lineas, alto: RELLENO_PANEL + 30 + 22 + lineas.length * alto + RELLENO_PANEL };
  };

  /**
   * El tamaño de palabra arranca en el que fija el producto y baja un escalón
   * mientras el contenido no entre. Sin esto, una consigna larga con diez
   * palabras propias empuja el segundo bloque por debajo del pie de marca.
   */
  const total = datos.deseadas.length + datos.noDeseadas.length;
  let tamanoPalabra = tamanoDePalabra(total);
  let altoPalabra = Math.round(tamanoPalabra * 1.34);
  let panelDeseadas = medirPanel(datos.deseadas, tamanoPalabra, altoPalabra);
  let panelNoDeseadas = medirPanel(datos.noDeseadas, tamanoPalabra, altoPalabra);

  const altoDe = (a: Panel, b: Panel) =>
    a.alto + b.alto + (a.alto && b.alto ? separacion : 0);

  while (altoDe(panelDeseadas, panelNoDeseadas) > disponible && tamanoPalabra > 20) {
    tamanoPalabra -= 4;
    altoPalabra = Math.round(tamanoPalabra * 1.34);
    panelDeseadas = medirPanel(datos.deseadas, tamanoPalabra, altoPalabra);
    panelNoDeseadas = medirPanel(datos.noDeseadas, tamanoPalabra, altoPalabra);
  }

  /* --- dibujo ----------------------------------------------------------- */

  let y = MARGEN_ARRIBA;

  if (consignaLineas.length > 0) {
    ctx.font = fuente(500, 38);
    ctx.fillStyle = COLORES_LIENZO.tintaSuave;
    y = dibujarLineas(ctx, consignaLineas, MARGEN, y, altoLineaConsigna);
    y += 44;
  }

  // Los bloques quedan centrados en el espacio que sobra entre la consigna y
  // el pie: con tres palabras por mazo, si no, el lienzo queda vacío abajo.
  const espacioLibre = disponible - altoDe(panelDeseadas, panelNoDeseadas);
  if (espacioLibre > 0) y += espacioLibre / 2;

  const pintarPanel = (
    panel: { lineas: string[]; alto: number },
    etiqueta: string,
    superficie: string,
    borde: string,
    desdeY: number,
  ): number => {
    if (panel.lineas.length === 0) return desdeY;

    ctx.fillStyle = superficie;
    rectanguloRedondeado(ctx, MARGEN, desdeY, ANCHO_UTIL, panel.alto, 28);
    ctx.fill();
    ctx.strokeStyle = borde;
    ctx.lineWidth = 2;
    rectanguloRedondeado(ctx, MARGEN, desdeY, ANCHO_UTIL, panel.alto, 28);
    ctx.stroke();

    const x = MARGEN + RELLENO_PANEL;
    let cursor = desdeY + RELLENO_PANEL;

    ctx.font = fuente(600, 30);
    ctx.fillStyle = COLORES_LIENZO.tintaSuave;
    ctx.fillText(etiqueta, x, cursor);
    cursor += 30 + 22;

    ctx.font = fuente(700, tamanoPalabra);
    ctx.fillStyle = COLORES_LIENZO.tinta;
    dibujarLineas(ctx, panel.lineas, x, cursor, altoPalabra);

    return desdeY + panel.alto;
  };

  y = pintarPanel(
    panelDeseadas,
    ETIQUETA_DESEADAS,
    COLORES_LIENZO.superficieDeseadas,
    COLORES_LIENZO.bordeDeseadas,
    y,
  );
  if (panelDeseadas.lineas.length && panelNoDeseadas.lineas.length) y += separacion;
  y = pintarPanel(
    panelNoDeseadas,
    ETIQUETA_NO_DESEADAS,
    COLORES_LIENZO.superficieNoDeseadas,
    COLORES_LIENZO.bordeNoDeseadas,
    y,
  );

  /* --- pie -------------------------------------------------------------- */

  const yPie = LIENZO_ALTO - altoPie;
  ctx.strokeStyle = COLORES_LIENZO.linea;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(MARGEN, yPie);
  ctx.lineTo(LIENZO_ANCHO - MARGEN, yPie);
  ctx.stroke();

  ctx.font = fuente(500, 26);
  ctx.fillStyle = COLORES_LIENZO.tintaSuave;
  ctx.fillText("Workshop de cultura emocional", MARGEN, yPie + 34);

  ctx.font = fuente(800, 34);
  ctx.fillStyle = COLORES_LIENZO.tinta;
  try {
    ctx.letterSpacing = "4px";
  } catch {
    /* navegador sin soporte: se dibuja sin espaciado */
  }
  ctx.fillText("DINAMIC", MARGEN, yPie + 72);
  try {
    ctx.letterSpacing = "0px";
  } catch {
    /* nada */
  }

  ctx.font = fuente(500, 28);
  ctx.fillStyle = COLORES_LIENZO.tintaSuave;
  ctx.textAlign = "right";
  ctx.fillText(DOMINIO_DINAMIC, LIENZO_ANCHO - MARGEN, yPie + 76);
  ctx.textAlign = "left";

  return canvas;
}

export function lienzoABlob(canvas: HTMLCanvasElement): Promise<Blob | null> {
  return new Promise((resolver) => {
    canvas.toBlob((blob) => resolver(blob), "image/png");
  });
}

/* ============================================ interfaces del navegador */

export type ResultadoCompartir = "compartido" | "copiado" | "descargado" | "error";

/**
 * Usa la interfaz nativa de compartir cuando existe; copia al portapapeles
 * cuando no. Cancelar el diálogo del sistema no es un error: se informa como
 * copiado solo cuando efectivamente se copió.
 */
export async function compartirTexto(texto: string): Promise<ResultadoCompartir> {
  if (typeof navigator !== "undefined" && navigator.share) {
    try {
      await navigator.share({ text: texto });
      return "compartido";
    } catch (error) {
      if (esCancelacion(error)) return "compartido";
    }
  }
  return (await copiarAlPortapapeles(texto)) ? "copiado" : "error";
}

export async function copiarAlPortapapeles(texto: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(texto);
      return true;
    }
  } catch {
    /* se intenta el camino viejo */
  }
  try {
    const area = document.createElement("textarea");
    area.value = texto;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

/**
 * `navigator.share({ files })` cuando existe, con respaldo a descarga.
 * Que la imagen esté además visible en pantalla es lo que hace que el camino
 * nunca falle: siempre se puede mantener presionado y guardar.
 */
export async function compartirImagen(
  blob: Blob,
  nombre = "mis-cartas.png",
): Promise<ResultadoCompartir> {
  const archivo = new File([blob], nombre, { type: "image/png" });

  if (
    typeof navigator !== "undefined" &&
    navigator.share &&
    navigator.canShare?.({ files: [archivo] })
  ) {
    try {
      await navigator.share({ files: [archivo] });
      return "compartido";
    } catch (error) {
      if (esCancelacion(error)) return "compartido";
    }
  }

  try {
    const url = URL.createObjectURL(blob);
    const enlace = document.createElement("a");
    enlace.href = url;
    enlace.download = nombre;
    document.body.appendChild(enlace);
    enlace.click();
    document.body.removeChild(enlace);
    setTimeout(() => URL.revokeObjectURL(url), 10_000);
    return "descargado";
  } catch {
    return "error";
  }
}

function esCancelacion(error: unknown): boolean {
  return error instanceof DOMException && error.name === "AbortError";
}
