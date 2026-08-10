import { useEffect, useRef } from "react";
import Bienvenida from "./pantallas/Bienvenida";
import Cartas from "./pantallas/Cartas";
import Config from "./pantallas/Config";
import Consigna from "./pantallas/Consigna";
import Mostrar from "./pantallas/Mostrar";
import Seleccion from "./pantallas/Seleccion";
import Trato from "./pantallas/Trato";
import { useApp } from "./estado/contexto";
import { useRuta } from "./estado/ruta";
import { pasoAGuardar, type Ruta } from "./dominio/ruteo";

export default function App() {
  const { trato, fijarPaso } = useApp();
  const { ruta, ir } = useRuta();

  // De dónde se venía, para que Configuración devuelva exactamente ahí.
  // Se calcula durante el render y no en un efecto: Configuración necesita el
  // valor en su primer render, y los efectos corren después.
  const anterior = useRef<Ruta>("bienvenida");
  const actual = useRef<Ruta>(ruta);
  if (actual.current !== ruta) {
    anterior.current = actual.current;
    actual.current = ruta;
  }

  // El paso guardado sigue a la pantalla: recargar en cualquier punto
  // devuelve al mismo lugar con la misma selección. Es el único lugar que
  // escribe `paso`; las pantallas navegan y nada más.
  useEffect(() => {
    const paso = pasoAGuardar(ruta);
    if (paso) fijarPaso(paso);
  }, [ruta, fijarPaso]);

  // Cambiar de pantalla empieza arriba. Sin esto, entrar a Configuración
  // desde una grilla desplazada aterriza en la mitad de la página.
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [ruta]);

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
      return <Config ir={ir} volverA={anterior.current} />;
    case "trato":
      return <Trato onListo={() => ir("bienvenida", true)} />;
    default:
      return <Bienvenida ir={ir} />;
  }
}
