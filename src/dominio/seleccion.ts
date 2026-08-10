import { MAX_COMODINES_POR_MAZO } from "./constantes";
import { compararPalabras, emocionPorId, formaDe } from "./emociones";
import type { Elegida, Mazo, Seleccion, Trato } from "./tipos";

/**
 * Las reglas de qué está elegido en un mazo. Viven acá y no en el contexto
 * porque son producto, no interfaz: definen exactamente lo que termina en el
 * texto y en la imagen que se comparten.
 */

/** Los comodines de un mazo. */
function comodinesDe(seleccion: Seleccion, mazo: Mazo): string[] {
  return seleccion.comodines.filter((c) => c.mazo === mazo).map((c) => c.texto);
}

/**
 * Lo elegido de un mazo, en orden alfabético y en la forma de trato pedida,
 * con las palabras propias **entre las demás** y no al final: en el mensaje
 * que se comparte tienen el mismo estatus que las del mazo.
 *
 * El orden de toque no se conserva a propósito: sería información sobre la
 * persona que nadie pidió.
 */
export function elegidasDe(
  seleccion: Seleccion,
  mazo: Mazo,
  trato: Trato,
): Elegida[] {
  const salida: Elegida[] = [];

  for (const id of seleccion[mazo]) {
    const emocion = emocionPorId(id);
    if (!emocion) continue;
    salida.push({ tipo: "emocion", id, palabra: formaDe(emocion, trato) });
  }
  for (const texto of comodinesDe(seleccion, mazo)) {
    salida.push({ tipo: "comodin", texto, palabra: texto });
  }

  return salida.sort((a, b) => compararPalabras(a.palabra, b.palabra));
}

/** Cuántas hay elegidas en un mazo. Los comodines cuentan: son una carta más. */
export function cantidadDe(seleccion: Seleccion, mazo: Mazo): number {
  return seleccion[mazo].length + comodinesDe(seleccion, mazo).length;
}

/**
 * Si se puede agregar esta palabra propia. Se rechaza cuando el mazo ya tiene
 * tres o cuando repite una que ya está, sin importar mayúsculas ni acentos:
 * dos fichas con el mismo texto no se distinguen en la bandeja.
 */
export function puedeAgregarComodin(
  seleccion: Seleccion,
  mazo: Mazo,
  texto: string,
): boolean {
  if (!texto) return false;
  const delMazo = comodinesDe(seleccion, mazo);
  if (delMazo.length >= MAX_COMODINES_POR_MAZO) return false;
  const clave = clavePalabra(texto);
  return !delMazo.some((otro) => clavePalabra(otro) === clave);
}

function clavePalabra(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLocaleLowerCase("es");
}

/** Si hay algo que valga la pena retomar al volver a abrir el enlace. */
export function hayProgreso(seleccion: Seleccion): boolean {
  return (
    seleccion.paso !== "bienvenida" ||
    seleccion.deseadas.length > 0 ||
    seleccion.noDeseadas.length > 0 ||
    seleccion.comodines.length > 0 ||
    seleccion.consigna !== ""
  );
}
