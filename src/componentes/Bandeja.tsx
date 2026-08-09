import type { Elegida } from "../dominio/tipos";

/**
 * Bandeja inferior fija con lo elegido. Se puede quitar desde ahí.
 *
 * Cuando se pasa el máximo, la bandeja muestra todo lo marcado —no se
 * desmarca nada— y el botón de continuar dice cuántas hay que sacar.
 */

type Props = {
  elegidas: Elegida[];
  max: number;
  onQuitar: (elegida: Elegida) => void;
  onContinuar: () => void;
  textoContinuar?: string;
};

export default function Bandeja({
  elegidas,
  max,
  onQuitar,
  onContinuar,
  textoContinuar = "Continuar",
}: Props) {
  const sobran = Math.max(0, elegidas.length - max);
  const pasado = sobran > 0;

  return (
    <div className="sticky bottom-0 z-20 border-t border-linea bg-papel/95 backdrop-blur supports-[backdrop-filter]:bg-papel/85">
      <div className="mx-auto w-full max-w-3xl px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3">
        {elegidas.length > 0 ? (
          <ul className="mb-3 flex flex-wrap gap-2">
            {elegidas.map((elegida) => (
              <li key={claveDe(elegida)}>
                <button
                  type="button"
                  onClick={() => onQuitar(elegida)}
                  aria-label={`Quitar ${elegida.palabra}`}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[var(--superficie-borde)] bg-[var(--superficie)] py-1 pl-3 pr-2 text-sm font-semibold text-tinta"
                >
                  {elegida.palabra}
                  <svg
                    viewBox="0 0 24 24"
                    width="15"
                    height="15"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mb-3 text-sm text-tinta-suave">
            Todavía no elegiste ninguna.
          </p>
        )}

        <button
          type="button"
          aria-disabled={pasado}
          onClick={() => {
            if (!pasado) onContinuar();
          }}
          className={
            "inline-flex min-h-12 w-full items-center justify-center rounded-xl border-2 px-5 font-semibold transition-colors duration-150 " +
            (pasado
              ? "cursor-not-allowed border-borde-control bg-papel-hundido text-tinta-suave"
              : "border-tinta bg-tinta text-papel hover:bg-tinta-suave")
          }
        >
          {pasado ? `Sacá ${sobran} para seguir` : textoContinuar}
        </button>
      </div>
    </div>
  );
}

export function claveDe(elegida: Elegida): string {
  return elegida.tipo === "emocion" ? elegida.id : `comodin:${elegida.texto}`;
}
