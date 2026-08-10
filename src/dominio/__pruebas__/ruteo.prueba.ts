import { describe, expect, it } from "vitest";
import { hashDeRuta, pasoAGuardar, rutaDeHash, rutaDePaso } from "../ruteo";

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

  it("guarda el paso de las pantallas del recorrido", () => {
    expect(pasoAGuardar("consigna")).toBe("consigna");
    expect(pasoAGuardar("deseadas")).toBe("deseadas");
    expect(pasoAGuardar("noDeseadas")).toBe("noDeseadas");
    expect(pasoAGuardar("cartas")).toBe("cartas");
  });

  it("no guarda paso para las pantallas que no son progreso", () => {
    // La bienvenida es el caso importante: si se guardara, volver a abrir el
    // enlace pelado pisaría el paso y `Seguir donde quedaste` no aparecería
    // nunca.
    expect(pasoAGuardar("bienvenida")).toBeNull();
    expect(pasoAGuardar("config")).toBeNull();
    expect(pasoAGuardar("mostrar")).toBeNull();
    expect(pasoAGuardar("trato")).toBeNull();
  });
});
