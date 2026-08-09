/**
 * El contador refleja el estado en el momento y anuncia sus cambios.
 *
 * Al pasar el máximo cambia de aspecto, pero no solo de color: se le agrega un
 * borde y el texto de apoyo dice cuántas sobran. Ningún estado codificado
 * únicamente por color.
 */

type Props = {
  cantidad: number;
  max: number;
};

export default function Contador({ cantidad, max }: Props) {
  const pasado = cantidad > max;

  return (
    <div className="flex items-center gap-2">
      <span
        className={
          "rounded-full px-3 py-1 text-sm font-bold tabular-nums " +
          (pasado
            ? "border-2 border-[var(--acento)] bg-[var(--superficie)] text-[var(--acento)]"
            : "border border-linea bg-papel-hundido text-tinta-suave")
        }
        aria-hidden="true"
      >
        {cantidad}/{max}
      </span>
      <span className="sr-only" aria-live="polite">
        {cantidad} de {max} elegidas
        {pasado ? `. Te sobran ${cantidad - max}.` : ""}
      </span>
    </div>
  );
}
