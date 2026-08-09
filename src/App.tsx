import { useEffect } from "react";
import Bienvenida from "./pantallas/Bienvenida";
import Cartas from "./pantallas/Cartas";
import Config from "./pantallas/Config";
import Consigna from "./pantallas/Consigna";
import Mostrar from "./pantallas/Mostrar";
import Seleccion from "./pantallas/Seleccion";
import Trato from "./pantallas/Trato";
import { useApp } from "./estado/contexto";
import { useRuta } from "./estado/ruta";
import { pasoDeRuta } from "./dominio/ruteo";

export default function App() {
  const { trato, fijarPaso } = useApp();
  const { ruta, ir } = useRuta();

  // El paso guardado sigue a la pantalla: recargar en cualquier punto
  // devuelve al mismo lugar con la misma selección.
  useEffect(() => {
    const paso = pasoDeRuta(ruta);
    if (paso) fijarPaso(paso);
  }, [ruta, fijarPaso]);

  // La preferencia de trato se pregunta una sola vez y antes que nada.
  // Configuración queda accesible igual, para poder borrar datos sin haber
  // contestado.
  if (trato === null && ruta !== "config") {
    return <Trato onListo={() => window.scrollTo({ top: 0 })} />;
  }

  switch (ruta) {
    case "consigna":
      return <Consigna ir={ir} />;
    case "deseadas":
      return <Seleccion mazo="deseadas" ir={ir} />;
    case "noDeseadas":
      return <Seleccion mazo="noDeseadas" ir={ir} />;
    case "cartas":
      return <Cartas ir={ir} />;
    case "mostrar":
      return <Mostrar ir={ir} />;
    case "config":
      return <Config ir={ir} />;
    case "trato":
      return <Trato onListo={() => ir("bienvenida", true)} />;
    default:
      return <Bienvenida ir={ir} />;
  }
}
