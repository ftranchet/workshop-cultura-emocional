import { describe, expect, it } from "vitest";
import { resolverTema } from "../tema";

describe("resolver el tema", () => {
  it("automático sigue al sistema", () => {
    expect(resolverTema("auto", true)).toBe("oscuro");
    expect(resolverTema("auto", false)).toBe("claro");
  });

  it("una elección explícita le gana al sistema", () => {
    // El caso que justifica que exista el control: el teléfono quedó en claro
    // dentro de una sala a oscuras, o al revés.
    expect(resolverTema("claro", true)).toBe("claro");
    expect(resolverTema("oscuro", false)).toBe("oscuro");
  });
});
