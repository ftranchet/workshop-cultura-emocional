import { useApp } from "../estado/contexto";
import type { Trato as TipoTrato } from "../dominio/tipos";

/**
 * Preferencia de trato. Aparece solo si el dispositivo no tiene preferencia
 * guardada.
 *
 * La pregunta es sobre trato, no sobre identidad: no dice «género» ni pide
 * ningún otro dato. Un toque guarda y entra, sin botón de confirmación.
 */
export default function Trato({ onListo }: { onListo: () => void }) {
  const { elegirTrato } = useApp();

  function elegir(valor: TipoTrato) {
    elegirTrato(valor);
    onListo();
  }

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-lg flex-col justify-center px-5 py-10">
      <h1 className="text-2xl font-bold leading-snug text-tinta">
        ¿Cómo preferís que te hablemos?
      </h1>

      <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {(
          [
            ["m", "Asombrado"],
            ["f", "Asombrada"],
          ] as const
        ).map(([valor, palabra]) => (
          <button
            key={valor}
            type="button"
            onClick={() => elegir(valor)}
            className="min-h-16 rounded-2xl border-2 border-borde-control bg-papel px-5 text-xl font-bold text-tinta transition-colors duration-150 hover:border-tinta hover:bg-papel-hundido"
          >
            {palabra}
          </button>
        ))}
      </div>

      <p className="mt-6 text-sm leading-relaxed text-tinta-suave">
        Elegí la que te resulte más cómoda. Lo podés cambiar cuando quieras.
      </p>
    </main>
  );
}
