import { describe, expect, it } from "vitest";
import { tamanoDePalabra, textoCompartido } from "../compartir";

const EJEMPLO = {
  consigna: "¿Cómo querés sentirte trabajando acá?",
  deseadas: ["Abierto", "Libre", "Valorado"],
  noDeseadas: ["Desbordado", "Invisible", "Confundido"],
};

describe("texto compartido", () => {
  it("respeta el formato exacto", () => {
    expect(textoCompartido(EJEMPLO)).toBe(
      [
        "¿Cómo querés sentirte trabajando acá?",
        "",
        "Quiero sentirme:",
        "Abierto, Libre, Valorado",
        "",
        "No quiero sentirme:",
        "Desbordado, Invisible, Confundido",
        "",
        "— Workshop de cultura emocional por: www.dinamic.com.ar",
      ].join("\n"),
    );
  });

  it("omite la consigna y su línea en blanco cuando está vacía", () => {
    const texto = textoCompartido({ ...EJEMPLO, consigna: "" });
    expect(texto.startsWith("Quiero sentirme:\n")).toBe(true);
    expect(texto).not.toContain("\n\n\n");
  });

  it("omite un bloque sin palabras en lugar de dejar la etiqueta suelta", () => {
    const texto = textoCompartido({ ...EJEMPLO, noDeseadas: [] });
    expect(texto).toContain("Quiero sentirme:");
    expect(texto).not.toContain("No quiero sentirme:");
  });

  it("incluye las palabras propias entre las demás, tal como se escribieron", () => {
    const texto = textoCompartido({
      ...EJEMPLO,
      deseadas: ["Abierto", "Con ganas de volver", "Libre"],
    });
    expect(texto).toContain("Abierto, Con ganas de volver, Libre");
  });

  it("siempre termina en la línea de distribución", () => {
    expect(textoCompartido({ consigna: "", deseadas: [], noDeseadas: [] })).toBe(
      "— Workshop de cultura emocional por: www.dinamic.com.ar",
    );
  });
});

describe("tamaño de palabra en la imagen", () => {
  it("es adaptativo según el total", () => {
    expect(tamanoDePalabra(0)).toBe(56);
    expect(tamanoDePalabra(6)).toBe(56);
    expect(tamanoDePalabra(7)).toBe(44);
    expect(tamanoDePalabra(10)).toBe(44);
    expect(tamanoDePalabra(11)).toBe(36);
    expect(tamanoDePalabra(16)).toBe(36);
  });
});
