import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  borrarTodo,
  escribirSeleccion,
  escribirTema,
  escribirTrato,
  leerSeleccion,
  leerTema,
  leerTrato,
  marcarPistaVista,
  normalizarComodin,
  pistaVista,
  recortarConsigna,
  seleccionInicial,
} from "../dominio/almacenamiento";
import { MAX_COMODINES_POR_MAZO } from "../dominio/constantes";
import { compararPalabras, emocionPorId, formaDe } from "../dominio/emociones";
import { parametrosDeEnlace } from "../dominio/enlace";
import type {
  Elegida,
  Mazo,
  Maximo,
  Paso,
  Seleccion,
  Tema,
  Trato,
} from "../dominio/tipos";
import { useAplicarTema } from "./tema";

type ValorContexto = {
  trato: Trato | null;
  /** Trato efectivo para renderizar antes de que la persona elija. */
  tratoEfectivo: Trato;
  elegirTrato: (trato: Trato) => void;

  tema: Tema;
  elegirTema: (tema: Tema) => void;

  seleccion: Seleccion;
  fijarConsigna: (consigna: string) => void;
  fijarMax: (max: Maximo) => void;
  fijarPaso: (paso: Paso) => void;

  alternarEmocion: (mazo: Mazo, id: string) => void;
  agregarComodin: (mazo: Mazo, texto: string) => boolean;
  quitarComodin: (mazo: Mazo, texto: string) => void;

  /** Lo elegido de un mazo, ordenado alfabéticamente, comodines incluidos. */
  elegidasDe: (mazo: Mazo) => Elegida[];
  cantidadDe: (mazo: Mazo) => number;
  hayProgreso: boolean;

  reiniciarSeleccion: () => void;
  borrarDatos: () => void;

  pistaPendiente: boolean;
  descartarPista: () => void;
};

const Contexto = createContext<ValorContexto | null>(null);

/**
 * Estado inicial: lo guardado en el dispositivo, más el prellenado por enlace.
 *
 * El enlace solo prellena mientras nadie eligió nada todavía. Una vez que la
 * persona empezó a elegir, lo que decidió le gana a lo que dice la dirección:
 * los parámetros son prellenado editable, no configuración impuesta.
 */
function estadoInicial(): Seleccion {
  const guardada = leerSeleccion();
  const base = guardada ?? seleccionInicial();

  const sinEmpezar =
    base.deseadas.length === 0 &&
    base.noDeseadas.length === 0 &&
    base.comodines.length === 0;
  if (!sinEmpezar) return base;

  const { consigna, max } = parametrosDeEnlace(
    typeof window === "undefined" ? "" : window.location.href,
  );
  if (consigna === null && max === null) return base;

  return {
    ...base,
    consigna: consigna ?? base.consigna,
    max: max ?? base.max,
  };
}

export function ProveedorApp({ children }: { children: ReactNode }) {
  const [trato, setTrato] = useState<Trato | null>(() => leerTrato());
  const [tema, setTema] = useState<Tema>(() => leerTema());
  const [seleccion, setSeleccion] = useState<Seleccion>(estadoInicial);
  const [pistaPendiente, setPistaPendiente] = useState<boolean>(
    () => !pistaVista(),
  );

  useAplicarTema(tema);

  useEffect(() => {
    escribirSeleccion(seleccion);
  }, [seleccion]);

  const tratoEfectivo: Trato = trato ?? "m";

  const actualizar = useCallback(
    (cambio: (previa: Seleccion) => Seleccion) => {
      setSeleccion((previa) => ({
        ...cambio(previa),
        actualizado: new Date().toISOString(),
      }));
    },
    [],
  );

  const elegirTrato = useCallback((valor: Trato) => {
    setTrato(valor);
    escribirTrato(valor);
  }, []);

  const elegirTema = useCallback((valor: Tema) => {
    setTema(valor);
    escribirTema(valor);
  }, []);

  const fijarConsigna = useCallback(
    (consigna: string) => {
      actualizar((previa) => ({ ...previa, consigna: recortarConsigna(consigna) }));
    },
    [actualizar],
  );

  const fijarMax = useCallback(
    (max: Maximo) => actualizar((previa) => ({ ...previa, max })),
    [actualizar],
  );

  const fijarPaso = useCallback(
    (paso: Paso) =>
      actualizar((previa) => (previa.paso === paso ? previa : { ...previa, paso })),
    [actualizar],
  );

  /**
   * Se puede marcar de más mientras se recorre la lista: nunca se bloquea una
   * carta ni se desmarca otra automáticamente. El límite es blando y lo
   * resuelve la persona antes de continuar.
   */
  const alternarEmocion = useCallback(
    (mazo: Mazo, id: string) => {
      actualizar((previa) => {
        const actuales = previa[mazo];
        const proximas = actuales.includes(id)
          ? actuales.filter((otro) => otro !== id)
          : [...actuales, id];
        return { ...previa, [mazo]: proximas };
      });
    },
    [actualizar],
  );

  const agregarComodin = useCallback(
    (mazo: Mazo, texto: string) => {
      const limpio = normalizarComodin(texto);
      if (!limpio) return false;
      let agregado = false;
      actualizar((previa) => {
        const delMazo = previa.comodines.filter((c) => c.mazo === mazo);
        const repetido = delMazo.some(
          (c) => c.texto.toLocaleLowerCase("es") === limpio.toLocaleLowerCase("es"),
        );
        if (repetido || delMazo.length >= MAX_COMODINES_POR_MAZO) return previa;
        agregado = true;
        return { ...previa, comodines: [...previa.comodines, { mazo, texto: limpio }] };
      });
      return agregado;
    },
    [actualizar],
  );

  const quitarComodin = useCallback(
    (mazo: Mazo, texto: string) => {
      actualizar((previa) => ({
        ...previa,
        comodines: previa.comodines.filter(
          (c) => !(c.mazo === mazo && c.texto === texto),
        ),
      }));
    },
    [actualizar],
  );

  const elegidasDe = useCallback(
    (mazo: Mazo): Elegida[] => {
      const desdeCartas: Elegida[] = [];
      for (const id of seleccion[mazo]) {
        const emocion = emocionPorId(id);
        if (!emocion) continue;
        desdeCartas.push({
          tipo: "emocion",
          id,
          palabra: formaDe(emocion, tratoEfectivo),
        });
      }
      const desdeComodines: Elegida[] = seleccion.comodines
        .filter((c) => c.mazo === mazo)
        .map((c) => ({ tipo: "comodin", texto: c.texto, palabra: c.texto }));

      // Las palabras propias van en la lista, entre las demás.
      return [...desdeCartas, ...desdeComodines].sort((a, b) =>
        compararPalabras(a.palabra, b.palabra),
      );
    },
    [seleccion, tratoEfectivo],
  );

  const cantidadDe = useCallback(
    (mazo: Mazo) =>
      seleccion[mazo].length +
      seleccion.comodines.filter((c) => c.mazo === mazo).length,
    [seleccion],
  );

  const hayProgreso =
    seleccion.paso !== "bienvenida" ||
    seleccion.deseadas.length > 0 ||
    seleccion.noDeseadas.length > 0 ||
    seleccion.comodines.length > 0 ||
    seleccion.consigna !== "";

  const reiniciarSeleccion = useCallback(() => {
    setSeleccion(seleccionInicial());
  }, []);

  const borrarDatos = useCallback(() => {
    borrarTodo();
    setSeleccion(seleccionInicial());
    setTrato(null);
    setTema("auto");
    setPistaPendiente(true);
  }, []);

  const descartarPista = useCallback(() => {
    setPistaPendiente((previa) => {
      if (previa) marcarPistaVista();
      return false;
    });
  }, []);

  const valor = useMemo<ValorContexto>(
    () => ({
      trato,
      tratoEfectivo,
      elegirTrato,
      tema,
      elegirTema,
      seleccion,
      fijarConsigna,
      fijarMax,
      fijarPaso,
      alternarEmocion,
      agregarComodin,
      quitarComodin,
      elegidasDe,
      cantidadDe,
      hayProgreso,
      reiniciarSeleccion,
      borrarDatos,
      pistaPendiente,
      descartarPista,
    }),
    [
      trato,
      tratoEfectivo,
      elegirTrato,
      tema,
      elegirTema,
      seleccion,
      fijarConsigna,
      fijarMax,
      fijarPaso,
      alternarEmocion,
      agregarComodin,
      quitarComodin,
      elegidasDe,
      cantidadDe,
      hayProgreso,
      reiniciarSeleccion,
      borrarDatos,
      pistaPendiente,
      descartarPista,
    ],
  );

  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>;
}

export function useApp(): ValorContexto {
  const valor = useContext(Contexto);
  if (!valor) throw new Error("useApp fuera de ProveedorApp");
  return valor;
}
