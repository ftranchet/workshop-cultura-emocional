/**
 * Tipos del dominio. Este archivo no importa nada de React a propósito:
 * todo lo que está en `dominio/` se prueba sin navegador.
 */

/** Forma de trato elegida por la persona. Extensible: "n" en v2. */
export type Trato = "m" | "f";

/** Los dos mazos. No hay más y no va a haber más. */
export type Mazo = "deseadas" | "noDeseadas";

/**
 * Apariencia. `auto` sigue la preferencia del sistema, que es lo que quiere
 * casi todo el mundo; las otras dos existen para el teléfono que quedó en
 * claro dentro de una sala a oscuras, o al revés.
 */
export type Tema = "auto" | "claro" | "oscuro";

/** El tema una vez resuelto: lo que termina en `data-tema`. */
export type TemaResuelto = "claro" | "oscuro";

/** Máximo de palabras por mazo. Lo elige quien facilita, no el producto. */
export type Maximo = 3 | 5;

export type Emocion = {
  /** Único por mazo, no por palabra: "des-incomodo" y "nod-incomodo" conviven. */
  id: string;
  mazo: Mazo;
  /** En las invariables el mismo valor está en todas las formas. */
  formas: Record<Trato, string>;
  invariable: boolean;
  /** Siempre sin marca de género. */
  descripcion: string;
};

/** Palabra propia. Cuenta para el máximo: es una carta más. */
export type Comodin = {
  mazo: Mazo;
  texto: string;
};

export type Paso =
  | "bienvenida"
  | "consigna"
  | "deseadas"
  | "noDeseadas"
  | "cartas";

export type Seleccion = {
  version: 1;
  /** Puede ser cadena vacía: la consigna es opcional. */
  consigna: string;
  max: Maximo;
  /** ids de emociones */
  deseadas: string[];
  noDeseadas: string[];
  comodines: Comodin[];
  paso: Paso;
  /** ISO */
  actualizado: string;
};

/** Lo que se elige dentro de un mazo: una carta del mazo o una palabra propia. */
export type Elegida =
  | { tipo: "emocion"; id: string; palabra: string }
  | { tipo: "comodin"; texto: string; palabra: string };
