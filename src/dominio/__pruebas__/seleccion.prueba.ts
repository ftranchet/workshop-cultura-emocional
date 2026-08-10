import { describe, expect, it } from "vitest";
import { seleccionInicial } from "../almacenamiento";
import {
  cantidadDe,
  elegidasDe,
  hayProgreso,
  puedeAgregarComodin,
} from "../seleccion";
import type { Comodin, Seleccion } from "../tipos";

function conDatos(cambios: Partial<Seleccion>): Seleccion {
  return { ...seleccionInicial(), ...cambios };
}

describe("lo elegido de un mazo", () => {
  it("va en orden alfabético, no en orden de toque", () => {
    const s = conDatos({ deseadas: ["des-valorado", "des-abierto", "des-libre"] });
    expect(elegidasDe(s, "deseadas", "m").map((e) => e.palabra)).toEqual([
      "Abierto",
      "Libre",
      "Valorado",
    ]);
  });

  it("usa la forma de trato pedida", () => {
    const s = conDatos({ deseadas: ["des-valorado"] });
    expect(elegidasDe(s, "deseadas", "f")[0].palabra).toBe("Valorada");
  });

  it("mezcla las palabras propias entre las demás, no al final", () => {
    const s = conDatos({
      deseadas: ["des-abierto", "des-valorado"],
      comodines: [{ mazo: "deseadas", texto: "Con ganas de volver" }],
    });
    expect(elegidasDe(s, "deseadas", "m").map((e) => e.palabra)).toEqual([
      "Abierto",
      "Con ganas de volver",
      "Valorado",
    ]);
  });

  it("no mezcla mazos", () => {
    const s = conDatos({
      deseadas: ["des-libre"],
      noDeseadas: ["nod-invisible"],
      comodines: [
        { mazo: "deseadas", texto: "propia deseada" },
        { mazo: "noDeseadas", texto: "propia no deseada" },
      ],
    });
    expect(elegidasDe(s, "deseadas", "m").map((e) => e.palabra)).toEqual([
      "Libre",
      "propia deseada",
    ]);
    expect(elegidasDe(s, "noDeseadas", "m").map((e) => e.palabra)).toEqual([
      "Invisible",
      "propia no deseada",
    ]);
  });

  it("ignora identificadores que ya no existen en el contenido", () => {
    const s = conDatos({ deseadas: ["des-libre", "des-inventado"] });
    expect(elegidasDe(s, "deseadas", "m")).toHaveLength(1);
  });

  it("distingue las tres palabras que están en los dos mazos", () => {
    const s = conDatos({ deseadas: ["des-incomodo"], noDeseadas: ["nod-incomodo"] });
    expect(elegidasDe(s, "deseadas", "m")[0].palabra).toBe("Incómodo");
    expect(elegidasDe(s, "noDeseadas", "m")[0].palabra).toBe("Incómodo");
    expect(elegidasDe(s, "deseadas", "m")).toHaveLength(1);
  });
});

describe("cantidad elegida", () => {
  it("cuenta las palabras propias: son una carta más", () => {
    const s = conDatos({
      deseadas: ["des-libre", "des-abierto"],
      comodines: [{ mazo: "deseadas", texto: "propia" }],
    });
    expect(cantidadDe(s, "deseadas")).toBe(3);
    expect(cantidadDe(s, "noDeseadas")).toBe(0);
  });
});

describe("agregar una palabra propia", () => {
  const tres: Comodin[] = [
    { mazo: "deseadas", texto: "una" },
    { mazo: "deseadas", texto: "dos" },
    { mazo: "deseadas", texto: "tres" },
  ];

  it("acepta hasta tres por mazo", () => {
    const s = conDatos({ comodines: tres.slice(0, 2) });
    expect(puedeAgregarComodin(s, "deseadas", "cuatro")).toBe(true);
    expect(puedeAgregarComodin(conDatos({ comodines: tres }), "deseadas", "x")).toBe(
      false,
    );
  });

  it("el límite es por mazo, no total", () => {
    const s = conDatos({ comodines: tres });
    expect(puedeAgregarComodin(s, "noDeseadas", "otra")).toBe(true);
  });

  it("rechaza repetidas sin importar mayúsculas ni acentos", () => {
    const s = conDatos({ comodines: [{ mazo: "deseadas", texto: "Más tranquilo" }] });
    expect(puedeAgregarComodin(s, "deseadas", "más tranquilo")).toBe(false);
    expect(puedeAgregarComodin(s, "deseadas", "MAS TRANQUILO")).toBe(false);
    expect(puedeAgregarComodin(s, "deseadas", "Más tranquila")).toBe(true);
  });

  it("rechaza la cadena vacía", () => {
    expect(puedeAgregarComodin(seleccionInicial(), "deseadas", "")).toBe(false);
  });
});

describe("hay progreso", () => {
  it("una selección recién creada no lo es", () => {
    expect(hayProgreso(seleccionInicial())).toBe(false);
  });

  it("lo es apenas hay consigna, elecciones, palabras propias o paso", () => {
    expect(hayProgreso(conDatos({ consigna: "algo" }))).toBe(true);
    expect(hayProgreso(conDatos({ deseadas: ["des-libre"] }))).toBe(true);
    expect(hayProgreso(conDatos({ noDeseadas: ["nod-invisible"] }))).toBe(true);
    expect(hayProgreso(conDatos({ paso: "cartas" }))).toBe(true);
    expect(
      hayProgreso(conDatos({ comodines: [{ mazo: "deseadas", texto: "x" }] })),
    ).toBe(true);
  });
});
