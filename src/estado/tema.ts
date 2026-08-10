import { useEffect } from "react";
import { COLOR_BARRA } from "../dominio/constantes";
import type { Tema, TemaResuelto } from "../dominio/tipos";

const CONSULTA = "(prefers-color-scheme: dark)";

export function resolverTema(tema: Tema): TemaResuelto {
  if (tema !== "auto") return tema;
  if (typeof window === "undefined" || !window.matchMedia) return "claro";
  return window.matchMedia(CONSULTA).matches ? "oscuro" : "claro";
}

/**
 * Estampa el tema resuelto en `<html>` y ajusta el color de la barra del
 * navegador.
 *
 * El primer valor lo pone el script de index.html antes del primer pintado;
 * esto lo mantiene al día cuando la persona cambia la preferencia o cuando el
 * sistema cambia de tema con la aplicación abierta.
 */
export function useAplicarTema(tema: Tema): void {
  useEffect(() => {
    const medio = window.matchMedia(CONSULTA);

    const aplicar = () => {
      const resuelto = resolverTema(tema);
      document.documentElement.setAttribute("data-tema", resuelto);
      const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
      if (meta) meta.content = COLOR_BARRA[resuelto];
    };

    aplicar();
    if (tema !== "auto") return;

    medio.addEventListener("change", aplicar);
    return () => medio.removeEventListener("change", aplicar);
  }, [tema]);
}
