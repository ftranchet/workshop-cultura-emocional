import { useEffect, useRef } from "react";
import Boton from "./Boton";

/**
 * Confirmación suave. Se usa para «No elegiste ninguna. ¿Seguimos igual?» y
 * para borrar los datos del dispositivo.
 *
 * `dialog` nativo otra vez: foco atrapado y cierre con Escape sin código
 * propio que mantener.
 */

type Props = {
  texto: string;
  confirmar: string;
  cancelar?: string;
  onConfirmar: () => void;
  onCancelar: () => void;
};

export default function Confirmacion({
  texto,
  confirmar,
  cancelar = "Volver",
  onConfirmar,
  onCancelar,
}: Props) {
  const referencia = useRef<HTMLDialogElement>(null);
  // El evento `close` se dispara también al confirmar; sin esta marca se
  // llamaría a onCancelar después de haber confirmado.
  const confirmado = useRef(false);

  useEffect(() => {
    const dialogo = referencia.current;
    if (dialogo && !dialogo.open) dialogo.showModal();
    return () => {
      if (dialogo?.open) dialogo.close();
    };
  }, []);

  return (
    <dialog
      ref={referencia}
      onClose={() => {
        if (!confirmado.current) onCancelar();
      }}
      className="carta-abierta max-w-[26rem] sm:w-[26rem]"
      aria-labelledby="confirmacion-texto"
    >
      <div className="p-6">
        <p id="confirmacion-texto" className="text-lg font-semibold text-tinta">
          {texto}
        </p>
        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row-reverse">
          <Boton
            ancho
            onClick={() => {
              confirmado.current = true;
              referencia.current?.close();
              onConfirmar();
            }}
          >
            {confirmar}
          </Boton>
          <Boton
            ancho
            variante="secundario"
            onClick={() => referencia.current?.close()}
          >
            {cancelar}
          </Boton>
        </div>
      </div>
    </dialog>
  );
}
