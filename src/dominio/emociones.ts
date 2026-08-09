import datos from "../contenido/emociones.json";
import type { Emocion, Mazo, Trato } from "./tipos";

type ArchivoEmociones = {
  version: number;
  emociones: Emocion[];
};

const archivo = datos as ArchivoEmociones;

/**
 * Orden alfabético con `localeCompare('es')` sobre la palabra tal como se
 * escribe, incluidas las que empiezan con preposición (A gusto, Con bronca,
 * En duda). Sin ignorar acentos ni artículos: lo predecible le gana a lo
 * elegante.
 *
 * El orden es el mismo para las dos formas de trato, porque masculino y
 * femenino difieren solo en la terminación. Eso hace que la grilla se vea
 * igual en todos los teléfonos de la sala.
 */
const colador = new Intl.Collator("es");

export function compararPalabras(a: string, b: string): number {
  return colador.compare(a, b);
}

export function formaDe(emocion: Emocion, trato: Trato): string {
  return emocion.formas[trato] ?? emocion.formas.m;
}

const porId = new Map<string, Emocion>();
for (const emocion of archivo.emociones) {
  porId.set(emocion.id, emocion);
}

export function emocionPorId(id: string): Emocion | undefined {
  return porId.get(id);
}

export function todasLasEmociones(): Emocion[] {
  return archivo.emociones;
}

/** Las cartas de un mazo, ordenadas alfabéticamente en la forma de trato pedida. */
export function emocionesDeMazo(mazo: Mazo, trato: Trato): Emocion[] {
  return archivo.emociones
    .filter((emocion) => emocion.mazo === mazo)
    .sort((a, b) => compararPalabras(formaDe(a, trato), formaDe(b, trato)));
}

/** Convierte una lista de ids en palabras, en la forma de trato pedida. */
export function palabrasDe(ids: string[], trato: Trato): string[] {
  const palabras: string[] = [];
  for (const id of ids) {
    const emocion = porId.get(id);
    if (emocion) palabras.push(formaDe(emocion, trato));
  }
  return palabras;
}

/** Los ids que existen en el contenido. Sirve para descartar basura guardada. */
export function idsValidos(ids: unknown, mazo: Mazo): string[] {
  if (!Array.isArray(ids)) return [];
  const vistos = new Set<string>();
  const salida: string[] = [];
  for (const id of ids) {
    if (typeof id !== "string" || vistos.has(id)) continue;
    const emocion = porId.get(id);
    if (emocion && emocion.mazo === mazo) {
      vistos.add(id);
      salida.push(id);
    }
  }
  return salida;
}
