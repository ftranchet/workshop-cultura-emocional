/**
 * Constantes del producto.
 *
 * URL_APP es la única dirección escrita en el código. La usan el texto y la
 * imagen compartidos. Si algún día hay dominio propio, se cambia acá, en
 * `base` de vite.config.ts y en un archivo CNAME. Nada más.
 */
export const URL_APP = "https://ftranchet.github.io/workshop-cultura-emocional/";

export const URL_DINAMIC = "https://www.dinamic.com.ar/";
export const DOMINIO_DINAMIC = "www.dinamic.com.ar";

/** Inyectada en tiempo de compilación desde package.json (ver vite.config.ts). */
declare const __VERSION_APP__: string;
declare const __FECHA_BUILD__: string;

export const VERSION_APP: string =
  typeof __VERSION_APP__ === "string" ? __VERSION_APP__ : "dev";
export const FECHA_BUILD: string =
  typeof __FECHA_BUILD__ === "string" ? __FECHA_BUILD__ : "";

/**
 * Color de la barra del navegador, por tema. Están repetidos en el script de
 * index.html, que corre antes de que exista un módulo que importar.
 */
export const COLOR_BARRA = {
  claro: "#FBF9F5",
  oscuro: "#141312",
} as const;

export const MAX_CONSIGNA = 140;
export const MAX_COMODIN = 40;
export const MAX_COMODINES_POR_MAZO = 3;

/** Vertical, que es como se lee en un teléfono. */
export const LIENZO_ANCHO = 1080;
export const LIENZO_ALTO = 1350;

export const ETIQUETA_DESEADAS = "Quiero sentirme";
export const ETIQUETA_NO_DESEADAS = "No quiero sentirme";

export const PIE_COMPARTIR = `— Workshop de cultura emocional por: ${DOMINIO_DINAMIC}`;

/**
 * Tipografía del sistema. No se carga ninguna fuente externa: es una
 * dependencia en tiempo de ejecución y el producto no tiene ninguna.
 */
export const FUENTE_LIENZO =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
