import type { Paso } from "./tipos";

/**
 * Ruteo por hash. GitHub Pages no reescribe rutas: cualquier dirección que no
 * sea un archivo real devuelve 404. Con hash no hace falta el truco del
 * 404.html.
 */
export type Ruta =
  | "trato"
  | "bienvenida"
  | "consigna"
  | "deseadas"
  | "noDeseadas"
  | "cartas"
  | "mostrar"
  | "config";

const POR_CAMINO: Record<string, Ruta> = {
  "": "bienvenida",
  "/": "bienvenida",
  "/trato": "trato",
  "/consigna": "consigna",
  "/deseadas": "deseadas",
  "/no-deseadas": "noDeseadas",
  "/cartas": "cartas",
  "/mostrar": "mostrar",
  "/config": "config",
};

const CAMINO_DE: Record<Ruta, string> = {
  trato: "#/trato",
  bienvenida: "#/",
  consigna: "#/consigna",
  deseadas: "#/deseadas",
  noDeseadas: "#/no-deseadas",
  cartas: "#/cartas",
  mostrar: "#/mostrar",
  config: "#/config",
};

export function rutaDeHash(hash: string): Ruta {
  const sinAlmohadilla = hash.startsWith("#") ? hash.slice(1) : hash;
  const camino = sinAlmohadilla.split("?")[0].replace(/\/+$/, "") || "/";
  return POR_CAMINO[camino] ?? "bienvenida";
}

export function hashDeRuta(ruta: Ruta): string {
  return CAMINO_DE[ruta];
}

/** El paso guardado se traduce a la pantalla donde quedó la persona. */
export function rutaDePaso(paso: Paso): Ruta {
  switch (paso) {
    case "consigna":
      return "consigna";
    case "deseadas":
      return "deseadas";
    case "noDeseadas":
      return "noDeseadas";
    case "cartas":
      return "cartas";
    default:
      return "bienvenida";
  }
}

/** La inversa, para guardar dónde está la persona sin inventar pasos nuevos. */
export function pasoDeRuta(ruta: Ruta): Paso | null {
  switch (ruta) {
    case "bienvenida":
      return "bienvenida";
    case "consigna":
      return "consigna";
    case "deseadas":
      return "deseadas";
    case "noDeseadas":
      return "noDeseadas";
    case "cartas":
      return "cartas";
    default:
      return null;
  }
}
