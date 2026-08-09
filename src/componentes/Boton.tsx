import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variante = "primario" | "secundario" | "fantasma";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variante?: Variante;
  ancho?: boolean;
  children: ReactNode;
};

const BASE =
  "inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 rounded-xl " +
  "font-semibold leading-tight transition-colors duration-150 " +
  "disabled:cursor-not-allowed";

const POR_VARIANTE: Record<Variante, string> = {
  primario:
    "bg-tinta text-papel border-2 border-tinta hover:bg-tinta-suave " +
    "disabled:bg-papel-hundido disabled:text-tinta-suave disabled:border-borde-control",
  secundario:
    "bg-papel text-tinta border-2 border-borde-control hover:bg-papel-hundido " +
    "disabled:text-tinta-suave disabled:opacity-70",
  fantasma:
    "bg-transparent text-tinta border-2 border-transparent underline underline-offset-4 " +
    "hover:bg-papel-hundido disabled:text-tinta-suave",
};

export default function Boton({
  variante = "primario",
  ancho = false,
  className = "",
  children,
  ...resto
}: Props) {
  return (
    <button
      type="button"
      className={`${BASE} ${POR_VARIANTE[variante]} ${ancho ? "w-full" : ""} ${className}`}
      {...resto}
    >
      {children}
    </button>
  );
}
