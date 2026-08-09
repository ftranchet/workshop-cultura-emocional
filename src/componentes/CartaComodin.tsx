import { useEffect, useRef, useState } from "react";
import { MAX_COMODIN } from "../dominio/constantes";
import { Tilde } from "./Carta";

/**
 * Comodines: hasta tres por mazo, al final de la grilla, después de la última
 * palabra alfabética. Cuentan para el máximo: son una carta más.
 *
 * Se muestra una sola casilla vacía por vez en lugar de las tres: tres
 * recuadros vacíos al final de una grilla de treinta palabras son ruido, y la
 * segunda casilla aparece igual apenas se completa la primera.
 */

export function ComodinVacio({ onAgregar }: { onAgregar: (texto: string) => boolean }) {
  const [editando, setEditando] = useState(false);
  const [texto, setTexto] = useState("");
  const campo = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editando) campo.current?.focus();
  }, [editando]);

  function confirmar() {
    const limpio = texto.trim();
    if (limpio) onAgregar(limpio);
    setTexto("");
    setEditando(false);
  }

  if (!editando) {
    return (
      <li className="carta border-dashed">
        <button
          type="button"
          className="carta-palabra text-tinta-suave"
          onClick={() => setEditando(true)}
        >
          Escribí la tuya
        </button>
        <span className="carta-circulo pointer-events-none" aria-hidden="true">
          <span className="circulo-dibujo border-dashed" />
        </span>
      </li>
    );
  }

  return (
    <li className="carta border-dashed p-2">
      <label className="sr-only" htmlFor="comodin-nuevo">
        Escribí tu propia palabra
      </label>
      <input
        id="comodin-nuevo"
        ref={campo}
        value={texto}
        maxLength={MAX_COMODIN}
        enterKeyHint="done"
        onChange={(evento) => setTexto(evento.target.value.replace(/[\r\n]/g, ""))}
        onBlur={confirmar}
        onKeyDown={(evento) => {
          if (evento.key === "Enter") {
            evento.preventDefault();
            confirmar();
          }
          if (evento.key === "Escape") {
            evento.preventDefault();
            setTexto("");
            setEditando(false);
          }
        }}
        placeholder="Tu palabra"
        className="w-full min-w-0 rounded-lg border border-borde-control bg-papel px-2.5 py-2 text-base font-semibold text-tinta"
      />
    </li>
  );
}

export function ComodinElegido({
  texto,
  onQuitar,
}: {
  texto: string;
  onQuitar: () => void;
}) {
  return (
    <li className="carta" data-elegida="true">
      <span className="carta-palabra cursor-default" data-largo="media">
        {texto}
      </span>
      <button
        type="button"
        className="carta-circulo"
        aria-pressed={true}
        aria-label={`Quitar ${texto}`}
        onClick={onQuitar}
      >
        <span className="circulo-dibujo" aria-hidden="true">
          <Tilde />
        </span>
      </button>
    </li>
  );
}
