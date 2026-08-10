import { describe, expect, it } from "vitest";
import {
  partirEnLineas,
  tamanoDePalabra,
  textoCompartido,
  unirPalabras,
} from "../compartir";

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

describe("corte de líneas de la imagen", () => {
  /** Medidor de ancho fijo: diez píxeles por carácter. */
  const medir = (texto: string) => texto.length * 10;

  it("corta por espacios", () => {
    expect(partirEnLineas(medir, "uno dos tres cuatro", 100)).toEqual([
      "uno dos",
      "tres",
      "cuatro",
    ]);
  });

  it("corta por caracteres una palabra que no entra", () => {
    // Un comodín de cuarenta letras sin espacios, o una consigna pegada.
    // Sin esto el texto se dibuja fuera del panel y se va del lienzo.
    const lineas = partirEnLineas(medir, "a".repeat(25), 100);
    expect(lineas).toEqual(["aaaaaaaaaa", "aaaaaaaaaa", "aaaaa"]);
    for (const linea of lineas) expect(medir(linea)).toBeLessThanOrEqual(100);
  });

  it("nunca devuelve una línea más ancha que el máximo", () => {
    const texto = `${"x".repeat(40)} corta ${"y".repeat(63)} fin`;
    for (const linea of partirEnLineas(medir, texto, 100)) {
      expect(medir(linea)).toBeLessThanOrEqual(100);
    }
  });

  it("no pierde ni inventa caracteres", () => {
    // Se compara sin espacios: un corte por caracteres parte una palabra al
    // medio y ahí no hay espacio que reponer.
    const texto = "hola mundo larguísimo pero legible";
    const sinEspacios = (t: string) => t.replace(/\s+/g, "");
    expect(sinEspacios(partirEnLineas(medir, texto, 90).join(""))).toBe(
      sinEspacios(texto),
    );
  });

  it("llena cada línea antes de pasar a la siguiente", () => {
    expect(partirEnLineas(medir, "hola mundo corto", 100)).toEqual([
      "hola mundo",
      "corto",
    ]);
  });

  it("con texto vacío no devuelve líneas", () => {
    expect(partirEnLineas(medir, "", 100)).toEqual([]);
    expect(partirEnLineas(medir, "   ", 100)).toEqual([]);
  });

  it("tolera un ancho ridículo sin colgarse", () => {
    expect(partirEnLineas(medir, "abc", 1)).toEqual(["a", "b", "c"]);
  });
});

describe("separador de palabras en la imagen", () => {
  it("deja el punto pegado a la palabra que lo precede", () => {
    // Así nunca queda un «·» solo al principio de una línea.
    expect(unirPalabras(["Abierto", "Libre", "Valorado"])).toBe(
      "Abierto · Libre · Valorado",
    );
    expect(unirPalabras(["Libre"])).toBe("Libre");
    expect(unirPalabras([])).toBe("");
  });

  it("el separador viaja con su palabra al cortar en líneas", () => {
    const medir = (t: string) => t.length * 10;
    const lineas = partirEnLineas(medir, unirPalabras(["uno", "dos", "tres"]), 100);
    expect(lineas.some((l) => l.trim() === "·")).toBe(false);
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
