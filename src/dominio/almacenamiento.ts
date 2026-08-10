import { MAX_COMODIN, MAX_COMODINES_POR_MAZO, MAX_CONSIGNA } from "./constantes";
import { idsValidos } from "./emociones";
import type { Comodin, Mazo, Maximo, Paso, Seleccion, Tema, Trato } from "./tipos";

export const CLAVE_TRATO = "dinamic.emociones.trato.v1";
export const CLAVE_ACTUAL = "dinamic.emociones.actual.v1";
export const CLAVE_PISTA = "dinamic.emociones.pista.v1";
/** Repetida en el script de index.html, que corre antes de los módulos. */
export const CLAVE_TEMA = "dinamic.emociones.tema.v1";

/**
 * En navegación privada de algunos navegadores el almacenamiento falla.
 * La aplicación tiene que seguir funcionando en memoria, así que toda
 * lectura y escritura pasa por acá y nada tira una excepción hacia afuera.
 *
 * La memoria manda mientras dura la pestaña, y guarda también los borrados
 * —el `null`—. Si el disco acepta una escritura y rechaza la siguiente, o
 * rechaza un borrado, lo último que hizo la persona es lo que vale: al revés,
 * «Borrar mis datos» parecería no haber hecho nada.
 */
const enMemoria = new Map<string, string | null>();

function leerCrudo(clave: string): string | null {
  if (enMemoria.has(clave)) return enMemoria.get(clave) ?? null;
  try {
    return window.localStorage.getItem(clave);
  } catch {
    return null;
  }
}

function escribirCrudo(clave: string, valor: string): void {
  enMemoria.set(clave, valor);
  try {
    window.localStorage.setItem(clave, valor);
  } catch {
    /* queda solo en memoria: es aceptable */
  }
}

function borrarCrudo(clave: string): void {
  enMemoria.set(clave, null);
  try {
    window.localStorage.removeItem(clave);
  } catch {
    /* nada que hacer */
  }
}

/* ------------------------------------------------------------------ trato */

export function leerTrato(): Trato | null {
  const valor = leerCrudo(CLAVE_TRATO);
  return valor === "m" || valor === "f" ? valor : null;
}

export function escribirTrato(trato: Trato): void {
  escribirCrudo(CLAVE_TRATO, trato);
}

/* ------------------------------------------------------------------- tema */

export function validarTema(valor: unknown): Tema {
  return valor === "claro" || valor === "oscuro" || valor === "auto"
    ? valor
    : "auto";
}

export function leerTema(): Tema {
  return validarTema(leerCrudo(CLAVE_TEMA));
}

export function escribirTema(tema: Tema): void {
  // `auto` es el valor por defecto: no se guarda, se borra.
  if (tema === "auto") borrarCrudo(CLAVE_TEMA);
  else escribirCrudo(CLAVE_TEMA, tema);
}

/* ------------------------------------------------------------------ pista */

export function pistaVista(): boolean {
  return leerCrudo(CLAVE_PISTA) === "1";
}

export function marcarPistaVista(): void {
  escribirCrudo(CLAVE_PISTA, "1");
}

/* -------------------------------------------------------------- selección */

export function seleccionInicial(): Seleccion {
  return {
    version: 1,
    consigna: "",
    max: 5,
    deseadas: [],
    noDeseadas: [],
    comodines: [],
    paso: "bienvenida",
    actualizado: new Date().toISOString(),
  };
}

const PASOS: Paso[] = [
  "bienvenida",
  "consigna",
  "deseadas",
  "noDeseadas",
  "cartas",
];

function normalizarConsigna(valor: unknown): string {
  if (typeof valor !== "string") return "";
  return valor.replace(/\s+/g, " ").trim().slice(0, MAX_CONSIGNA);
}

/**
 * Mientras se escribe no se puede recortar espacios: hacerlo impide tipear
 * una palabra nueva. Se limita el largo y se sacan los saltos de línea, nada
 * más. La normalización completa corre al guardar y al leer.
 */
export function recortarConsigna(valor: string): string {
  return valor.replace(/[\r\n\t]+/g, " ").slice(0, MAX_CONSIGNA);
}

export function normalizarComodin(valor: unknown): string {
  if (typeof valor !== "string") return "";
  return valor.replace(/[\r\n]+/g, " ").replace(/\s+/g, " ").trim().slice(0, MAX_COMODIN);
}

function comodinesValidos(valor: unknown): Comodin[] {
  if (!Array.isArray(valor)) return [];
  const salida: Comodin[] = [];
  const cuenta: Record<Mazo, number> = { deseadas: 0, noDeseadas: 0 };
  for (const bruto of valor) {
    if (!bruto || typeof bruto !== "object") continue;
    const mazo = (bruto as Comodin).mazo;
    if (mazo !== "deseadas" && mazo !== "noDeseadas") continue;
    const texto = normalizarComodin((bruto as Comodin).texto);
    if (!texto) continue;
    if (cuenta[mazo] >= MAX_COMODINES_POR_MAZO) continue;
    cuenta[mazo] += 1;
    salida.push({ mazo, texto });
  }
  return salida;
}

/**
 * Valida `version` y descarta lo que no entiende en lugar de romper.
 * Una selección guardada por una versión futura no bloquea la aplicación:
 * se empieza de nuevo.
 */
export function validarSeleccion(bruto: unknown): Seleccion | null {
  if (!bruto || typeof bruto !== "object") return null;
  const objeto = bruto as Record<string, unknown>;
  if (objeto.version !== 1) return null;

  const max: Maximo = objeto.max === 3 ? 3 : 5;
  const paso = PASOS.includes(objeto.paso as Paso)
    ? (objeto.paso as Paso)
    : "bienvenida";

  return {
    version: 1,
    consigna: normalizarConsigna(objeto.consigna),
    max,
    deseadas: idsValidos(objeto.deseadas, "deseadas"),
    noDeseadas: idsValidos(objeto.noDeseadas, "noDeseadas"),
    comodines: comodinesValidos(objeto.comodines),
    paso,
    actualizado:
      typeof objeto.actualizado === "string"
        ? objeto.actualizado
        : new Date().toISOString(),
  };
}

export function leerSeleccion(): Seleccion | null {
  const crudo = leerCrudo(CLAVE_ACTUAL);
  if (!crudo) return null;
  try {
    return validarSeleccion(JSON.parse(crudo));
  } catch {
    return null;
  }
}

export function escribirSeleccion(seleccion: Seleccion): void {
  escribirCrudo(CLAVE_ACTUAL, JSON.stringify(seleccion));
}

/** Config → "Borrar mis datos de este dispositivo". */
export function borrarTodo(): void {
  borrarCrudo(CLAVE_ACTUAL);
  borrarCrudo(CLAVE_TRATO);
  borrarCrudo(CLAVE_PISTA);
  borrarCrudo(CLAVE_TEMA);
}
