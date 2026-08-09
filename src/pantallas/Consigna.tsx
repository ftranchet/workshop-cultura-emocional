import { useState } from "react";
import Boton from "../componentes/Boton";
import BotonConfig from "../componentes/BotonConfig";
import consignasJson from "../contenido/consignas.json";
import { MAX_CONSIGNA } from "../dominio/constantes";
import { construirEnlace } from "../dominio/enlace";
import { copiarAlPortapapeles } from "../dominio/compartir";
import { useApp } from "../estado/contexto";
import type { Ruta } from "../dominio/ruteo";

type Ejemplo = { contexto: string; texto: string };
const EJEMPLOS = (consignasJson as { consignas: Ejemplo[] }).consignas;

/**
 * Consigna y máximo.
 *
 * El campo de consigna es opcional: se puede empezar vacío. Los ejemplos son
 * disparadores; lo interesante casi siempre es la consigna que arma quien
 * facilita para ese equipo y ese día.
 */
export default function Consigna({ ir }: { ir: (ruta: Ruta) => void }) {
  const { seleccion, fijarConsigna, fijarMax, fijarPaso } = useApp();
  const [copiado, setCopiado] = useState(false);

  async function copiarEnlace() {
    const ok = await copiarAlPortapapeles(
      construirEnlace(seleccion.consigna, seleccion.max),
    );
    if (ok) {
      setCopiado(true);
      window.setTimeout(() => setCopiado(false), 2500);
    }
  }

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-lg flex-col px-5 pb-8 pt-3">
      <div className="flex justify-end">
        <BotonConfig />
      </div>

      <main className="flex-1 py-4">
        <h1 className="text-2xl font-bold text-tinta">La consigna de hoy</h1>
        <p className="mt-3 leading-relaxed text-tinta-suave">
          Tu facilitador te va a compartir una consigna. Escribila acá para
          tenerla presente.
        </p>

        <label className="sr-only" htmlFor="campo-consigna">
          Consigna (opcional)
        </label>
        <input
          id="campo-consigna"
          type="text"
          inputMode="text"
          maxLength={MAX_CONSIGNA}
          value={seleccion.consigna}
          placeholder="¿Cómo querés sentirte trabajando acá?"
          onChange={(evento) => fijarConsigna(evento.target.value)}
          className="mt-5 w-full rounded-xl border-2 border-borde-control bg-papel px-4 py-3 text-base text-tinta placeholder:text-tinta-suave/70"
        />
        <p className="mt-1.5 text-xs text-tinta-suave">
          Opcional · máximo {MAX_CONSIGNA} caracteres
        </p>

        {seleccion.consigna ? (
          <div className="mt-3 flex items-center gap-3">
            <Boton variante="fantasma" onClick={copiarEnlace}>
              Copiar enlace con esta consigna
            </Boton>
            <span aria-live="polite" className="text-sm font-semibold text-tinta">
              {copiado ? "Copiado" : ""}
            </span>
          </div>
        ) : null}

        <h2 className="mt-8 text-sm font-bold uppercase tracking-wide text-tinta-suave">
          Ejemplos
        </h2>
        <ul className="mt-3 flex flex-col gap-2">
          {EJEMPLOS.map((ejemplo) => (
            <li key={ejemplo.texto}>
              <button
                type="button"
                onClick={() => fijarConsigna(ejemplo.texto)}
                className="w-full rounded-xl border border-borde-control bg-papel px-4 py-3 text-left transition-colors duration-150 hover:bg-papel-hundido"
              >
                <span className="block text-xs uppercase tracking-wide text-tinta-suave">
                  {ejemplo.contexto}
                </span>
                <span className="mt-0.5 block font-semibold text-tinta">
                  {ejemplo.texto}
                </span>
              </button>
            </li>
          ))}
        </ul>

        <fieldset className="mt-8 border-0 p-0">
          <legend className="text-sm font-bold uppercase tracking-wide text-tinta-suave">
            Máximo de palabras por lista
          </legend>
          <div className="mt-3 flex gap-3">
            {([3, 5] as const).map((valor) => (
              <label
                key={valor}
                className={
                  "flex min-h-14 flex-1 cursor-pointer items-center justify-center gap-2.5 rounded-xl border-2 text-lg font-bold transition-colors duration-150 " +
                  (seleccion.max === valor
                    ? "border-tinta bg-papel-hundido text-tinta"
                    : "border-borde-control bg-papel text-tinta-suave")
                }
              >
                <input
                  type="radio"
                  name="maximo"
                  value={valor}
                  checked={seleccion.max === valor}
                  onChange={() => fijarMax(valor)}
                  className="h-5 w-5 accent-[var(--color-tinta)]"
                />
                {valor}
              </label>
            ))}
          </div>
        </fieldset>
      </main>

      <div className="pt-2">
        <Boton
          ancho
          onClick={() => {
            fijarPaso("deseadas");
            ir("deseadas");
          }}
        >
          Comenzar
        </Boton>
      </div>
    </div>
  );
}
