import { URL_DINAMIC } from "../dominio/constantes";

export default function PieDinamic({ className = "" }: { className?: string }) {
  return (
    <p className={`text-sm leading-relaxed text-tinta-suave ${className}`}>
      En{" "}
      <a
        className="enlace font-semibold"
        href={URL_DINAMIC}
        target="_blank"
        rel="noopener"
      >
        DINAMIC
      </a>{" "}
      ayudamos a las personas y organizaciones a crecer de manera sostenida.
    </p>
  );
}
