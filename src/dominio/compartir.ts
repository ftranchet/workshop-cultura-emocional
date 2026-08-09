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

const COLORES = {
  papel: "#FBF9F5",
  tinta: "#1C1A17",
  tintaSuave: "#5A544C",
  /** Arena tibia. */
  superficieDeseadas: "#F2E8D8",
  bordeDeseadas: "#DCC9A8",
  /** Gris azulado frío. Nunca verde y rojo: convierten «Con bronca» en error. */
  superficieNoDeseadas: "#E7ECF2",
  bordeNoDeseadas: "#C6D2DD",
  linea: "#D9D2C7",
};

const MARGEN = 72;
const ANCHO_UTIL = LIENZO_ANCHO - MARGEN * 2;
const RELLENO_PANEL = 40;

type Lineas = { lineas: string[]; alto: number };

function partirEnLineas(
  ctx: CanvasRenderingContext2D,
  texto: string,
  anchoMaximo: number,
  alturaLinea: number,
): Lineas {
  const palabras = texto.split(" ").filter(Boolean);
  const lineas: string[] = [];
  let actual = "";

  for (const palabra of palabras) {
    const tentativa = actual ? `${actual} ${palabra}` : palabra;
    if (ctx.measureText(tentativa).width <= anchoMaximo || !actual) {
      actual = tentativa;
    } else {
      lineas.push(actual);
      actual = palabra;
    }
  }
  if (actual) lineas.push(actual);

  return { lineas, alto: lineas.length * alturaLinea };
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
  ctx.fillStyle = COLORES.papel;
  ctx.fillRect(0, 0, LIENZO_ANCHO, LIENZO_ALTO);

  const total = datos.deseadas.length + datos.noDeseadas.length;
  const tamanoPalabra = tamanoDePalabra(total);
  const altoPalabra = Math.round(tamanoPalabra * 1.34);

  /* --- medición --------------------------------------------------------- */

  const consigna = datos.consigna.trim();
  let consignaLineas: string[] = [];
  const altoLineaConsigna = 52;
  if (consigna) {
    ctx.font = fuente(500, 38);
    consignaLineas = partirEnLineas(ctx, consigna, ANCHO_UTIL, altoLineaConsigna).lineas;
  }

  const medirPanel = (palabras: string[]): { lineas: string[]; alto: number } => {
    if (palabras.length === 0) return { lineas: [], alto: 0 };
    ctx.font = fuente(700, tamanoPalabra);
    const { lineas } = partirEnLineas(
      ctx,
      palabras.join(" · "),
      ANCHO_UTIL - RELLENO_PANEL * 2,
      altoPalabra,
    );
    // relleno + etiqueta (30px + 22 de aire) + palabras + relleno
    const alto = RELLENO_PANEL + 30 + 22 + lineas.length * altoPalabra + RELLENO_PANEL;
    return { lineas, alto };
  };

  const panelDeseadas = medirPanel(datos.deseadas);
  const panelNoDeseadas = medirPanel(datos.noDeseadas);

  /* --- dibujo ----------------------------------------------------------- */

  const altoPie = 150;
  let y = 96;

  if (consignaLineas.length > 0) {
    ctx.font = fuente(500, 38);
    ctx.fillStyle = COLORES.tintaSuave;
    y = dibujarLineas(ctx, consignaLineas, MARGEN, y, altoLineaConsigna);
    y += 44;
  }

  const separacion = 32;
  const altoPaneles =
    panelDeseadas.alto +
    panelNoDeseadas.alto +
    (panelDeseadas.alto && panelNoDeseadas.alto ? separacion : 0);
  // Los bloques quedan centrados en el espacio que sobra entre la consigna y
  // el pie: con tres palabras por mazo, si no, el lienzo queda vacío abajo.
  const espacioLibre = LIENZO_ALTO - altoPie - y - altoPaneles;
  if (espacioLibre > 0) y += espacioLibre / 2;

  const pintarPanel = (
    panel: { lineas: string[]; alto: number },
    etiqueta: string,
    superficie: string,
    borde: string,
    arriba: number,
  ): number => {
    if (panel.lineas.length === 0) return arriba;

    ctx.fillStyle = superficie;
    rectanguloRedondeado(ctx, MARGEN, arriba, ANCHO_UTIL, panel.alto, 28);
    ctx.fill();
    ctx.strokeStyle = borde;
    ctx.lineWidth = 2;
    rectanguloRedondeado(ctx, MARGEN, arriba, ANCHO_UTIL, panel.alto, 28);
    ctx.stroke();

    const x = MARGEN + RELLENO_PANEL;
    let cursor = arriba + RELLENO_PANEL;

    ctx.font = fuente(600, 30);
    ctx.fillStyle = COLORES.tintaSuave;
    ctx.fillText(etiqueta, x, cursor);
    cursor += 30 + 22;

    ctx.font = fuente(700, tamanoPalabra);
    ctx.fillStyle = COLORES.tinta;
    dibujarLineas(ctx, panel.lineas, x, cursor, altoPalabra);

    return arriba + panel.alto;
  };

  y = pintarPanel(
    panelDeseadas,
    ETIQUETA_DESEADAS,
    COLORES.superficieDeseadas,
    COLORES.bordeDeseadas,
    y,
  );
  if (panelDeseadas.lineas.length && panelNoDeseadas.lineas.length) y += separacion;
  y = pintarPanel(
    panelNoDeseadas,
    ETIQUETA_NO_DESEADAS,
    COLORES.superficieNoDeseadas,
    COLORES.bordeNoDeseadas,
    y,
  );

  /* --- pie -------------------------------------------------------------- */

  const yPie = LIENZO_ALTO - altoPie;
  ctx.strokeStyle = COLORES.linea;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(MARGEN, yPie);
  ctx.lineTo(LIENZO_ANCHO - MARGEN, yPie);
  ctx.stroke();

  ctx.font = fuente(500, 26);
  ctx.fillStyle = COLORES.tintaSuave;
  ctx.fillText("Workshop de cultura emocional", MARGEN, yPie + 34);

  ctx.font = fuente(800, 34);
  ctx.fillStyle = COLORES.tinta;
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
  ctx.fillStyle = COLORES.tintaSuave;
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
