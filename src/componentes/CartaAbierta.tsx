import { useEffect, useRef } from "react";
import Boton from "./Boton";

/**
 * La carta abierta. Ocupa la pantalla o casi.
 *
 * Se usa el elemento `dialog` nativo: atrapa el foco, cierra con Escape y
 * devuelve el foco al control que la abrió sin que haya que escribir —ni
 * mantener— una trampa de foco propia.
 *
 * La palabra aparece solo en la forma de trato elegida. El mayor peso
 * tipográfico de toda la aplicación está acá.
 */

type Props = {
  palabra: string;
  descripcion: string;
  elegida: boolean;
  onAlternar: () => void;
  onCerrar: () => void;
};

export default function CartaAbierta({
  palabra,
  descripcion,
  elegida,
  onAlternar,
  onCerrar,
}: Props) {
  const referencia = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialogo = referencia.current;
    if (dialogo && !dialogo.open) dialogo.showModal();
    // La acción devuelve a la grilla en la misma posición de barrido: se
    // congela el fondo mientras la carta está abierta.
    const previo = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previo;
      if (dialogo?.open) dialogo.close();
    };
  }, []);

  return (
    <dialog
      ref={referencia}
      className="carta-abierta"
      aria-labelledby="carta-abierta-palabra"
      onClose={onCerrar}
    >
      <div className="flex min-h-[100%] flex-col p-5 sm:p-7">
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => referencia.current?.close()}
            aria-label="Cerrar"
            className="grid h-11 w-11 place-items-center rounded-full text-tinta-suave hover:bg-papel-hundido"
          >
            <svg
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="flex flex-1 flex-col justify-center py-6">
          <h2
            id="carta-abierta-palabra"
            className="text-4xl font-bold leading-tight text-tinta sm:text-5xl"
          >
            {palabra}
          </h2>
          <p className="mt-5 max-w-[34ch] text-lg leading-relaxed text-tinta-suave sm:text-xl">
            {descripcion}
          </p>
        </div>

        <Boton
          ancho
          variante={elegida ? "secundario" : "primario"}
          onClick={() => {
            onAlternar();
            referencia.current?.close();
          }}
        >
          {elegida ? "Quitar" : "Elegir"}
        </Boton>
      </div>
    </dialog>
  );
}
