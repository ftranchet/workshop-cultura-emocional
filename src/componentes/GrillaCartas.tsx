import type { ReactNode } from "react";

/**
 * Grilla de dos columnas en celular, tres o cuatro en escritorio.
 * Las filas se igualan en alto para que la grilla no quede escalonada cuando
 * una palabra larga ocupa dos líneas.
 */
export default function GrillaCartas({
  etiqueta,
  children,
}: {
  etiqueta: string;
  children: ReactNode;
}) {
  return (
    <ul
      aria-label={etiqueta}
      className="grid auto-rows-fr grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4"
    >
      {children}
    </ul>
  );
}
