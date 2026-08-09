import { MAX_CONSIGNA, URL_APP } from "./constantes";
import type { Maximo } from "./tipos";

export type ParametrosEnlace = {
  consigna: string | null;
  max: Maximo | null;
};

/**
 * Prellenado opcional por enlace: `#/?c=<consigna>&n=3`.
 *
 * Es prellenado editable, no configuración impuesta. Valores inválidos se
 * ignoran y se usa el valor por defecto: nunca romper por un enlace mal
 * formado.
 *
 * Se leen los dos lugares donde alguien podría pegarlos —antes y después del
 * `#`— porque los clientes de chat recortan direcciones de maneras creativas.
 */
export function parametrosDeEnlace(href: string): ParametrosEnlace {
  const consultas = consultasDe(href);
  let consigna: string | null = null;
  let max: Maximo | null = null;

  for (const consulta of consultas) {
    const parametros = new URLSearchParams(consulta);

    const c = parametros.get("c");
    if (consigna === null && c !== null) {
      const limpia = c.replace(/\s+/g, " ").trim().slice(0, MAX_CONSIGNA);
      if (limpia) consigna = limpia;
    }

    const n = parametros.get("n");
    if (max === null && (n === "3" || n === "5")) {
      max = n === "3" ? 3 : 5;
    }
  }

  return { consigna, max };
}

function consultasDe(href: string): string[] {
  const consultas: string[] = [];
  const corte = href.indexOf("#");
  const antes = corte === -1 ? href : href.slice(0, corte);
  const despues = corte === -1 ? "" : href.slice(corte + 1);

  const consultaAntes = antes.indexOf("?");
  if (consultaAntes !== -1) consultas.push(antes.slice(consultaAntes + 1));

  const consultaDespues = despues.indexOf("?");
  if (consultaDespues !== -1) consultas.push(despues.slice(consultaDespues + 1));

  return consultas;
}

/**
 * `Copiar enlace con esta consigna`. Es un botón, no una pantalla, y está
 * disponible para cualquiera. La aplicación lee estos parámetros; esta
 * función solo arma la dirección que alguien pega en un chat.
 */
export function construirEnlace(consigna: string, max: Maximo): string {
  const parametros = new URLSearchParams();
  const limpia = consigna.trim().slice(0, MAX_CONSIGNA);
  if (limpia) parametros.set("c", limpia);
  parametros.set("n", String(max));
  return `${URL_APP}#/?${parametros.toString()}`;
}
