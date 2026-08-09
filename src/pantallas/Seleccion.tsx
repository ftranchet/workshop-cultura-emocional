import { useEffect, useMemo, useState } from "react";
import Bandeja from "../componentes/Bandeja";
import Carta from "../componentes/Carta";
import CartaAbierta from "../componentes/CartaAbierta";
import { ComodinElegido, ComodinVacio } from "../componentes/CartaComodin";
import Confirmacion from "../componentes/Confirmacion";
import Contador from "../componentes/Contador";
import GrillaCartas from "../componentes/GrillaCartas";
import {
  ETIQUETA_DESEADAS,
  ETIQUETA_NO_DESEADAS,
  MAX_COMODINES_POR_MAZO,
} from "../dominio/constantes";
import { emocionesDeMazo, formaDe } from "../dominio/emociones";
import type { Ruta } from "../dominio/ruteo";
import type { Emocion, Mazo } from "../dominio/tipos";
import { useApp } from "../estado/contexto";

/**
 * Selección. Deseadas primero: empezar por lo deseado evita que la sesión
 * arranque en registro defensivo.
 *
 * El límite es blando. Se puede marcar de más mientras se recorre la lista;
 * al pasar el máximo el contador cambia y el botón de continuar dice cuántas
 * hay que sacar. Nunca se bloquea una carta ni se desmarca otra
 * automáticamente.
 */

type Props = {
  mazo: Mazo;
  ir: (ruta: Ruta) => void;
};

export default function Seleccion({ mazo, ir }: Props) {
  const {
    seleccion,
    tratoEfectivo,
    alternarEmocion,
    agregarComodin,
    quitarComodin,
    elegidasDe,
    cantidadDe,
    fijarPaso,
    pistaPendiente,
    descartarPista,
  } = useApp();

  const [abierta, setAbierta] = useState<Emocion | null>(null);
  const [confirmandoVacio, setConfirmandoVacio] = useState(false);

  const cartas = useMemo(
    () => emocionesDeMazo(mazo, tratoEfectivo),
    [mazo, tratoEfectivo],
  );
  const elegidas = elegidasDe(mazo);
  const cantidad = cantidadDe(mazo);
  const comodines = seleccion.comodines.filter((c) => c.mazo === mazo);

  // La indicación de un solo uso se descarta con cualquier toque y no vuelve.
  //
  // Se escucha `click` y no `pointerdown` a propósito: al sacar el aviso la
  // grilla sube, y si el estado cambia entre apretar y soltar, el dedo termina
  // sobre otra carta y el toque se pierde. Con `click` el primer toque hace
  // las dos cosas: elige y descarta el aviso.
  useEffect(() => {
    if (!pistaPendiente) return;
    const descartar = () => descartarPista();
    window.addEventListener("click", descartar, { once: true });
    window.addEventListener("keydown", descartar, { once: true });
    return () => {
      window.removeEventListener("click", descartar);
      window.removeEventListener("keydown", descartar);
    };
  }, [pistaPendiente, descartarPista]);

  const titulo = mazo === "deseadas" ? ETIQUETA_DESEADAS : ETIQUETA_NO_DESEADAS;
  const atras: Ruta = mazo === "deseadas" ? "consigna" : "deseadas";
  const siguiente: Ruta = mazo === "deseadas" ? "noDeseadas" : "cartas";

  function continuar() {
    if (cantidad === 0) {
      setConfirmandoVacio(true);
      return;
    }
    avanzar();
  }

  function avanzar() {
    fijarPaso(mazo === "deseadas" ? "noDeseadas" : "cartas");
    ir(siguiente);
    window.scrollTo({ top: 0 });
  }

  return (
    <div data-mazo={mazo} className="flex min-h-dvh flex-col bg-papel">
      <header className="sticky top-0 z-20 border-b border-linea bg-papel/95 backdrop-blur supports-[backdrop-filter]:bg-papel/85">
        <div className="mx-auto flex w-full max-w-3xl items-center gap-2 px-3 py-2">
          <button
            type="button"
            onClick={() => {
              fijarPaso(mazo === "deseadas" ? "consigna" : "deseadas");
              ir(atras);
            }}
            aria-label="Volver"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-tinta hover:bg-papel-hundido"
          >
            <svg
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>

          <p className="min-w-0 flex-1 truncate text-sm text-tinta-suave">
            {seleccion.consigna}
          </p>

          <Contador cantidad={cantidad} max={seleccion.max} />
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl flex-1 px-3 pb-6 pt-4">
        <h1 className="text-xl font-bold text-tinta">{titulo}</h1>
        <p className="mt-1 text-sm text-tinta-suave">
          Elegí hasta {seleccion.max}. Tocá la palabra para leer qué significa.
        </p>

        {pistaPendiente ? (
          <p className="mt-4 rounded-xl border border-[var(--superficie-borde)] bg-[var(--superficie)] px-4 py-3 text-sm font-medium text-tinta">
            Tocá la palabra para leerla. Tocá el círculo para elegirla.
          </p>
        ) : null}

        <div className="mt-4">
          <GrillaCartas etiqueta={titulo}>
            {cartas.map((emocion) => (
              <Carta
                key={emocion.id}
                palabra={formaDe(emocion, tratoEfectivo)}
                elegida={seleccion[mazo].includes(emocion.id)}
                onLeer={() => setAbierta(emocion)}
                onAlternar={() => alternarEmocion(mazo, emocion.id)}
              />
            ))}

            {comodines.map((comodin) => (
              <ComodinElegido
                key={`comodin:${comodin.texto}`}
                texto={comodin.texto}
                onQuitar={() => quitarComodin(mazo, comodin.texto)}
              />
            ))}

            {comodines.length < MAX_COMODINES_POR_MAZO ? (
              <ComodinVacio onAgregar={(texto) => agregarComodin(mazo, texto)} />
            ) : null}
          </GrillaCartas>
        </div>
      </main>

      <Bandeja
        elegidas={elegidas}
        max={seleccion.max}
        onQuitar={(elegida) => {
          if (elegida.tipo === "emocion") alternarEmocion(mazo, elegida.id);
          else quitarComodin(mazo, elegida.texto);
        }}
        onContinuar={continuar}
        textoContinuar={mazo === "deseadas" ? "Continuar" : "Ver mis cartas"}
      />

      {abierta ? (
        <CartaAbierta
          palabra={formaDe(abierta, tratoEfectivo)}
          descripcion={abierta.descripcion}
          elegida={seleccion[mazo].includes(abierta.id)}
          onAlternar={() => alternarEmocion(mazo, abierta.id)}
          onCerrar={() => setAbierta(null)}
        />
      ) : null}

      {confirmandoVacio ? (
        <Confirmacion
          texto="No elegiste ninguna. ¿Seguimos igual?"
          confirmar="Seguir"
          cancelar="Elegir alguna"
          onConfirmar={() => {
            setConfirmandoVacio(false);
            avanzar();
          }}
          onCancelar={() => setConfirmandoVacio(false)}
        />
      ) : null}
    </div>
  );
}
