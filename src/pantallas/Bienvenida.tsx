import Boton from "../componentes/Boton";
import BotonConfig from "../componentes/BotonConfig";
import PieDinamic from "../componentes/PieDinamic";
import { useApp } from "../estado/contexto";
import { rutaDePaso, type Ruta } from "../dominio/ruteo";

/**
 * Primera pantalla de quien vuelve.
 *
 * El texto no dice un número, porque el número todavía no está elegido.
 */
export default function Bienvenida({ ir }: { ir: (ruta: Ruta) => void }) {
  const { seleccion, hayProgreso } = useApp();

  const rutaGuardada = rutaDePaso(seleccion.paso);
  const puedeSeguir = hayProgreso && rutaGuardada !== "bienvenida";

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-lg flex-col px-5 pb-8 pt-3">
      <div className="flex justify-end">
        <BotonConfig />
      </div>

      <main className="flex flex-1 flex-col justify-center py-6">
        <h1 className="text-3xl font-bold text-tinta">¡Hola!</h1>

        <div className="mt-6 space-y-4 text-lg leading-relaxed text-tinta">
          <p>Vamos a hablar sobre emociones en el trabajo.</p>
          <p>Vas a elegir emociones que querés sentir y emociones que no.</p>
          <p>Después las compartimos y conversamos.</p>
          <p className="text-tinta-suave">
            No hay respuestas correctas y nadie te puntúa.
          </p>
        </div>

        <div className="mt-9 space-y-3">
          <Boton ancho onClick={() => ir("consigna")}>
            Empezar
          </Boton>
          {puedeSeguir ? (
            <Boton ancho variante="secundario" onClick={() => ir(rutaGuardada)}>
              Seguir donde quedaste
            </Boton>
          ) : null}
        </div>
      </main>

      <PieDinamic className="mt-8" />
    </div>
  );
}
