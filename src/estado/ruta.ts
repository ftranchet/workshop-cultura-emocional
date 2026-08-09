import { useCallback, useEffect, useState } from "react";
import { hashDeRuta, rutaDeHash, type Ruta } from "../dominio/ruteo";

function hashActual(): string {
  return typeof window === "undefined" ? "#/" : window.location.hash;
}

/**
 * Ruteo por hash, sin biblioteca. Ocho pantallas y un `hashchange`: cualquier
 * enrutador sería una pieza más para mantener.
 */
export function useRuta(): {
  ruta: Ruta;
  ir: (ruta: Ruta, reemplazar?: boolean) => void;
} {
  const [ruta, setRuta] = useState<Ruta>(() => rutaDeHash(hashActual()));

  useEffect(() => {
    const alCambiar = () => setRuta(rutaDeHash(hashActual()));
    window.addEventListener("hashchange", alCambiar);
    return () => window.removeEventListener("hashchange", alCambiar);
  }, []);

  const ir = useCallback((destino: Ruta, reemplazar = false) => {
    const hash = hashDeRuta(destino);
    if (window.location.hash === hash) {
      setRuta(destino);
      return;
    }
    if (reemplazar) {
      const url = `${window.location.pathname}${window.location.search}${hash}`;
      window.history.replaceState(null, "", url);
      setRuta(destino);
    } else {
      window.location.hash = hash;
    }
  }, []);

  return { ruta, ir };
}
