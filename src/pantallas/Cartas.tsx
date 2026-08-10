import { useEffect, useRef, useState } from "react";
import Boton from "../componentes/Boton";
import BotonConfig from "../componentes/BotonConfig";
import BotonVolver from "../componentes/BotonVolver";
import PieDinamic from "../componentes/PieDinamic";
import {
  compartirImagen,
  compartirTexto,
  dibujarImagen,
  lienzoABlob,
  textoCompartido,
  type DatosCompartir,
} from "../dominio/compartir";
import { ETIQUETA_DESEADAS, ETIQUETA_NO_DESEADAS } from "../dominio/constantes";
import type { Ruta } from "../dominio/ruteo";
import { useApp } from "../estado/contexto";

/**
 * Tus cartas.
 *
 * La imagen se dibuja apenas se entra y queda visible en pantalla a tamaño
 * reducido. Eso es lo que hace que el camino nunca falle: si compartir o
 * descargar no funcionan, siempre se puede mantener presionado y guardar.
 */
export default function Cartas({ ir }: { ir: (ruta: Ruta) => void }) {
  const { seleccion, elegidasDe } = useApp();
  const lienzo = useRef<HTMLCanvasElement>(null);
  const [blob, setBlob] = useState<Blob | null>(null);
  const [aviso, setAviso] = useState("");

  const datos: DatosCompartir = {
    consigna: seleccion.consigna,
    deseadas: elegidasDe("deseadas").map((e) => e.palabra),
    noDeseadas: elegidasDe("noDeseadas").map((e) => e.palabra),
  };
  const clave = `${datos.consigna}|${datos.deseadas.join(",")}|${datos.noDeseadas.join(",")}`;

  useEffect(() => {
    let vigente = true;
    setBlob(null);
    (async () => {
      const canvas = lienzo.current;
      if (!canvas) return;
      await dibujarImagen(datos, canvas);
      if (!vigente) return;
      setBlob(await lienzoABlob(canvas));
    })();
    return () => {
      vigente = false;
    };
    // `clave` resume el contenido dibujado: si no cambió, no hay que redibujar.
  }, [clave]);

  function avisar(texto: string) {
    setAviso(texto);
    window.setTimeout(() => setAviso(""), 2500);
  }

  async function alCompartirTexto() {
    const resultado = await compartirTexto(textoCompartido(datos));
    if (resultado === "copiado") avisar("Copiado");
    if (resultado === "error") avisar("No se pudo copiar");
  }

  async function alCompartirImagen() {
    if (!blob) return;
    const resultado = await compartirImagen(blob);
    if (resultado === "descargado") avisar("Imagen descargada");
    if (resultado === "error") avisar("No se pudo compartir la imagen");
  }

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-lg flex-col px-5 pb-8 pt-3">
      {/* La flecha vuelve un paso, a la última grilla; `Volver a elegir` vuelve
          al principio del recorrido. Son dos cosas distintas y por eso están
          las dos. */}
      <div className="flex items-center justify-between">
        <BotonVolver onClick={() => ir("noDeseadas")} />
        <BotonConfig />
      </div>

      <main className="flex-1 py-4">
        <h1 className="text-2xl font-bold text-tinta">Estas son tus cartas</h1>

        {seleccion.consigna ? (
          <p className="mt-3 text-base text-tinta-suave">{seleccion.consigna}</p>
        ) : null}

        <Bloque
          mazo="deseadas"
          titulo={ETIQUETA_DESEADAS}
          palabras={datos.deseadas}
        />
        <Bloque
          mazo="noDeseadas"
          titulo={ETIQUETA_NO_DESEADAS}
          palabras={datos.noDeseadas}
        />

        <div className="mt-8 flex flex-col gap-2.5 sm:flex-row">
          <Boton ancho onClick={alCompartirTexto}>
            Compartir texto
          </Boton>
          <Boton ancho variante="secundario" onClick={alCompartirImagen} disabled={!blob}>
            Compartir imagen
          </Boton>
        </div>

        <p aria-live="polite" className="mt-2 min-h-5 text-sm font-semibold text-tinta">
          {aviso}
        </p>

        <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
          <Boton ancho variante="secundario" onClick={() => ir("mostrar")}>
            Mostrar en grande
          </Boton>
          <Boton ancho variante="secundario" onClick={() => ir("deseadas")}>
            Volver a elegir
          </Boton>
        </div>

        <h2 className="mt-10 text-sm font-bold uppercase tracking-wide text-tinta-suave">
          Tu imagen
        </h2>
        <p className="mt-1 text-sm text-tinta-suave">
          Mantené presionada la imagen para guardarla.
        </p>
        <canvas
          ref={lienzo}
          role="img"
          aria-label="Imagen con tus cartas, lista para compartir"
          className="mt-3 h-auto w-full rounded-xl border border-linea"
        />
      </main>

      <PieDinamic className="mt-8" />
    </div>
  );
}

function Bloque({
  mazo,
  titulo,
  palabras,
}: {
  mazo: "deseadas" | "noDeseadas";
  titulo: string;
  palabras: string[];
}) {
  return (
    <section
      data-mazo={mazo}
      className="mt-6 rounded-2xl border border-[var(--superficie-borde)] bg-[var(--superficie)] px-4 py-4"
    >
      <h2 className="text-sm font-bold uppercase tracking-wide text-tinta-suave">
        {titulo}
      </h2>
      <p className="mt-2 text-xl font-bold leading-snug text-tinta">
        {palabras.length > 0 ? palabras.join(" · ") : "—"}
      </p>
    </section>
  );
}
