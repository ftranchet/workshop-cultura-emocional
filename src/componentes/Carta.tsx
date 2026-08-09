/**
 * El componente carta.
 *
 * Es el detalle que define la calidad de la herramienta, porque seleccionar y
 * leer compiten por el mismo gesto. Dos zonas, dos controles reales:
 *
 *   la palabra  → abre la carta con la descripción
 *   el círculo  → elige o quita en el momento, sin abrir nada
 *
 * El estado seleccionado no se codifica solo con color: relleno + tilde +
 * peso de borde.
 */

type Props = {
  palabra: string;
  elegida: boolean;
  onLeer: () => void;
  onAlternar: () => void;
};

function largoDe(palabra: string): "corta" | "media" | "larga" {
  if (palabra.length <= 10) return "corta";
  if (palabra.length <= 14) return "media";
  return "larga";
}

export default function Carta({ palabra, elegida, onLeer, onAlternar }: Props) {
  return (
    <li className="carta" data-elegida={elegida}>
      <button
        type="button"
        className="carta-palabra"
        data-largo={largoDe(palabra)}
        aria-label={`Leer qué significa ${palabra}`}
        onClick={onLeer}
      >
        {palabra}
      </button>

      <button
        type="button"
        className="carta-circulo"
        aria-pressed={elegida}
        aria-label={`${elegida ? "Quitar" : "Elegir"} ${palabra}`}
        onClick={onAlternar}
      >
        <span className="circulo-dibujo" aria-hidden="true">
          {elegida ? <Tilde /> : null}
        </span>
      </button>
    </li>
  );
}

export function Tilde() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="15"
      height="15"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 12.5 9.5 18 20 6.5" />
    </svg>
  );
}
