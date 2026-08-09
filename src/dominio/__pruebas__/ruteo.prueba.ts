import { describe, expect, it } from "vitest";
import { hashDeRuta, pasoDeRuta, rutaDeHash, rutaDePaso } from "../ruteo";

describe("ruteo por hash", () => {
  it("reconoce las ocho pantallas", () => {
    expect(rutaDeHash("#/")).toBe("bienvenida");
    expect(rutaDeHash("")).toBe("bienvenida");
    expect(rutaDeHash("#/trato")).toBe("trato");
    expect(rutaDeHash("#/consigna")).toBe("consigna");
    expect(rutaDeHash("#/deseadas")).toBe("deseadas");
    expect(rutaDeHash("#/no-deseadas")).toBe("noDeseadas");
    expect(rutaDeHash("#/cartas")).toBe("cartas");
    expect(rutaDeHash("#/mostrar")).toBe("mostrar");
    expect(rutaDeHash("#/config")).toBe("config");
  });

  it("ignora la consulta y la barra final", () => {
    expect(rutaDeHash("#/consigna?c=hola&n=3")).toBe("consigna");
    expect(rutaDeHash("#/cartas/")).toBe("cartas");
    expect(rutaDeHash("#/?c=hola")).toBe("bienvenida");
  });

  it("cae en bienvenida ante cualquier dirección desconocida", () => {
    expect(rutaDeHash("#/no-existe")).toBe("bienvenida");
    expect(rutaDeHash("#basura")).toBe("bienvenida");
  });

  it("va y vuelve entre ruta y hash", () => {
    for (const ruta of [
      "bienvenida",
      "consigna",
      "deseadas",
      "noDeseadas",
      "cartas",
      "mostrar",
      "config",
      "trato",
    ] as const) {
      expect(rutaDeHash(hashDeRuta(ruta))).toBe(ruta);
    }
  });
});

describe("paso guardado", () => {
  it("traduce el paso a la pantalla donde quedó la persona", () => {
    expect(rutaDePaso("deseadas")).toBe("deseadas");
    expect(rutaDePaso("noDeseadas")).toBe("noDeseadas");
    expect(rutaDePaso("cartas")).toBe("cartas");
    expect(rutaDePaso("bienvenida")).toBe("bienvenida");
  });

  it("no inventa pasos para las pantallas que no son del recorrido", () => {
    expect(pasoDeRuta("config")).toBeNull();
    expect(pasoDeRuta("mostrar")).toBeNull();
    expect(pasoDeRuta("deseadas")).toBe("deseadas");
  });
});
