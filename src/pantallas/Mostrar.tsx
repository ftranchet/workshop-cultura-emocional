import type { Ruta } from "../dominio/ruteo";
import { useApp } from "../estado/contexto";

/**
 * Modo mostrar.
 *
 * Existe por un requisito literal: que alguien lea tus cartas desde metro y
 * medio. Solo las palabras. Sin descripciones, sin botones, sin encabezado.
 * Máximo contraste —negro puro sobre blanco puro, o al revés en modo oscuro,
 * nunca la paleta de la aplicación— y un toque en cualquier lado vuelve.
 *
 * En una sala a oscuras, blanco a pantalla completa encandila a quien lo
 * sostiene y a quien lo mira: el máximo contraste es el del ambiente, no un
 * color fijo.
 *
 * Los dos mazos se separan con una línea y no con un rótulo: un rótulo sería
 * texto que no es una palabra elegida y compite por el mismo espacio.
 */
export default function Mostrar({ ir }: { ir: (ruta: Ruta) => void }) {
  const { elegidasDe } = useApp();

  const deseadas = elegidasDe("deseadas").map((e) => e.palabra);
  const noDeseadas = elegidasDe("noDeseadas").map((e) => e.palabra);
  const total = deseadas.length + noDeseadas.length;

  // Mínimo 40 px, ideal 56 px o más en celular.
  const tamano =
    total <= 6
      ? "clamp(2.75rem, 11vw, 4.5rem)"
      : total <= 10
        ? "clamp(2.5rem, 8vw, 3.5rem)"
        : "clamp(2.5rem, 6.5vw, 3rem)";

  return (
    <div className="relative flex min-h-dvh w-full flex-col justify-center gap-6 bg-mostrar-fondo px-5 py-8">
      <Lista palabras={deseadas} tamano={tamano} />
      {deseadas.length > 0 && noDeseadas.length > 0 ? (
        <hr className="w-24 border-t-4 border-mostrar-tinta" />
      ) : null}
      <Lista palabras={noDeseadas} tamano={tamano} />

      {/* Un toque en cualquier lado vuelve. El control cubre la pantalla
          entera y va arriba: no hay nada más con lo que interactuar acá. */}
      <button
        type="button"
        onClick={() => ir("cartas")}
        aria-label="Volver. Tocá en cualquier lado."
        className="absolute inset-0 h-full w-full cursor-pointer"
      />
    </div>
  );
}

function Lista({ palabras, tamano }: { palabras: string[]; tamano: string }) {
  if (palabras.length === 0) return null;
  return (
    <ul className="space-y-1">
      {palabras.map((palabra) => (
        <li
          key={palabra}
          className="font-extrabold leading-[1.1] text-mostrar-tinta"
          style={{ fontSize: tamano }}
        >
          {palabra}
        </li>
      ))}
    </ul>
  );
}
