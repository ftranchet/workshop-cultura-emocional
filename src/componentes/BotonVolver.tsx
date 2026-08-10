/**
 * Flecha de volver en la esquina superior izquierda.
 *
 * Está en un solo lugar porque tiene que verse y ubicarse igual en todas las
 * pantallas: si en una está y en otra no, el gesto de volver deja de ser
 * confiable y hay que buscar el botón cada vez.
 */
export default function BotonVolver({
  onClick,
  className = "",
}: {
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Volver"
      className={`grid h-11 w-11 shrink-0 place-items-center rounded-full text-tinta hover:bg-papel-hundido ${className}`}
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
  );
}
