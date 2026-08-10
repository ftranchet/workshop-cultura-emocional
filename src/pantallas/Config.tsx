import { useState } from "react";
import Boton from "../componentes/Boton";
import Confirmacion from "../componentes/Confirmacion";
import {
  FECHA_BUILD,
  URL_DINAMIC,
  VERSION_APP,
} from "../dominio/constantes";
import type { Ruta } from "../dominio/ruteo";
import { useApp } from "../estado/contexto";

/** Configuración. Accesible desde cualquier pantalla. */
export default function Config({
  ir,
  volverA,
}: {
  ir: (ruta: Ruta) => void;
  /** La pantalla desde la que se abrió Configuración. */
  volverA: Ruta;
}) {
  const { trato, elegirTrato, tema, elegirTema, borrarDatos } = useApp();
  const [confirmando, setConfirmando] = useState(false);

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-lg flex-col px-5 pb-8 pt-3">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => ir(volverA)}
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
        <h1 className="text-xl font-bold text-tinta">Configuración</h1>
      </div>

      <main className="flex-1 py-6">
        <section>
          <h2 className="text-sm font-bold uppercase tracking-wide text-tinta-suave">
            Cómo preferís que te hablemos
          </h2>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {(
              [
                ["m", "Asombrado"],
                ["f", "Asombrada"],
              ] as const
            ).map(([valor, palabra]) => (
              <button
                key={valor}
                type="button"
                onClick={() => elegirTrato(valor)}
                aria-pressed={trato === valor}
                className={
                  "min-h-14 rounded-xl border-2 px-4 text-lg font-bold transition-colors duration-150 " +
                  (trato === valor
                    ? "border-tinta bg-papel-hundido text-tinta"
                    : "border-borde-control bg-papel text-tinta-suave")
                }
              >
                {palabra}
              </button>
            ))}
          </div>
          <p className="mt-2 text-sm text-tinta-suave">
            Es sobre cómo te escribe la aplicación. No guardamos ningún otro dato.
          </p>
        </section>

        <hr className="my-8 border-linea" />

        <section>
          <h2 className="text-sm font-bold uppercase tracking-wide text-tinta-suave">
            Apariencia
          </h2>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {(
              [
                ["auto", "Automático"],
                ["claro", "Claro"],
                ["oscuro", "Oscuro"],
              ] as const
            ).map(([valor, nombre]) => (
              <button
                key={valor}
                type="button"
                onClick={() => elegirTema(valor)}
                aria-pressed={tema === valor}
                className={
                  "min-h-14 rounded-xl border-2 px-2 text-sm font-bold transition-colors duration-150 " +
                  (tema === valor
                    ? "border-tinta bg-papel-hundido text-tinta"
                    : "border-borde-control bg-papel text-tinta-suave")
                }
              >
                {nombre}
              </button>
            ))}
          </div>
          <p className="mt-2 text-sm text-tinta-suave">
            Automático sigue lo que tenga configurado tu teléfono. La imagen
            que compartís se genera siempre clara, para que quince mensajes en
            el mismo chat se vean iguales.
          </p>
        </section>

        <hr className="my-8 border-linea" />

        <section>
          <h2 className="text-sm font-bold uppercase tracking-wide text-tinta-suave">
            Tus datos
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-tinta-suave">
            Todo lo que elegís vive en este dispositivo. No hay cuentas, no hay
            servidor y nada se envía a Dinamic.
          </p>
          <Boton
            variante="secundario"
            className="mt-3"
            onClick={() => setConfirmando(true)}
          >
            Borrar mis datos de este dispositivo
          </Boton>
        </section>

        <hr className="my-8 border-linea" />

        <section>
          <h2 className="text-sm font-bold uppercase tracking-wide text-tinta-suave">
            Sobre Dinamic
          </h2>
          <p className="mt-2 leading-relaxed text-tinta">
            En Dinamic ayudamos a las personas y organizaciones a crecer de
            manera sostenida. Trabajamos con equipos en cultura, liderazgo y
            desarrollo, y esta herramienta es una de las que usamos en nuestros
            encuentros.
          </p>
          <a
            className="enlace mt-3 inline-block font-semibold"
            href={URL_DINAMIC}
            target="_blank"
            rel="noopener"
          >
            dinamic.com.ar
          </a>
        </section>

        <hr className="my-8 border-linea" />

        <p className="text-sm text-tinta-suave">
          Versión {VERSION_APP}
          {FECHA_BUILD ? ` · ${FECHA_BUILD}` : ""}
        </p>
      </main>

      {confirmando ? (
        <Confirmacion
          texto="Se borra tu selección y tu preferencia de trato en este dispositivo. ¿Seguimos?"
          confirmar="Borrar"
          onConfirmar={() => {
            setConfirmando(false);
            borrarDatos();
            ir("bienvenida");
          }}
          onCancelar={() => setConfirmando(false)}
        />
      ) : null}
    </div>
  );
}
