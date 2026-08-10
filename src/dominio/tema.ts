import type { Tema, TemaResuelto } from "./tipos";

/**
 * Qué tema se aplica realmente. `auto` sigue al sistema; las otras dos ganan.
 *
 * Es una regla de tres líneas, pero decide cómo se ve toda la aplicación, así
 * que vive en el dominio y se prueba sin navegador. `estado/tema.ts` solo le
 * pasa lo que dice `matchMedia`.
 */
export function resolverTema(tema: Tema, prefiereOscuro: boolean): TemaResuelto {
  if (tema === "claro" || tema === "oscuro") return tema;
  return prefiereOscuro ? "oscuro" : "claro";
}
