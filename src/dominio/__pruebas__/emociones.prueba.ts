import { describe, expect, it } from "vitest";
import {
  compararPalabras,
  emocionesDeMazo,
  formaDe,
  todasLasEmociones,
} from "../emociones";

describe("contenido", () => {
  it("tiene sesenta términos, treinta por mazo", () => {
    const todas = todasLasEmociones();
    expect(todas).toHaveLength(60);
    expect(todas.filter((e) => e.mazo === "deseadas")).toHaveLength(30);
    expect(todas.filter((e) => e.mazo === "noDeseadas")).toHaveLength(30);
  });

  it("no repite identificadores", () => {
    const ids = todasLasEmociones().map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("usa el prefijo del mazo en el identificador", () => {
    for (const emocion of todasLasEmociones()) {
      expect(emocion.id.startsWith(emocion.mazo === "deseadas" ? "des-" : "nod-")).toBe(
        true,
      );
    }
  });

  it("las invariables tienen el mismo valor en todas las formas", () => {
    for (const emocion of todasLasEmociones()) {
      if (emocion.invariable) {
        expect(emocion.formas.f).toBe(emocion.formas.m);
      } else {
        expect(emocion.formas.f).not.toBe(emocion.formas.m);
      }
    }
  });

  it("mantiene las tres palabras que están a propósito en los dos mazos", () => {
    for (const raiz of ["incomodo", "inquieto", "rebelde"]) {
      const enDeseadas = todasLasEmociones().find((e) => e.id === `des-${raiz}`);
      const enNoDeseadas = todasLasEmociones().find((e) => e.id === `nod-${raiz}`);
      expect(enDeseadas).toBeDefined();
      expect(enNoDeseadas).toBeDefined();
      // Descripciones distintas: el contexto define la valencia.
      expect(enDeseadas?.descripcion).not.toBe(enNoDeseadas?.descripcion);
    }
  });

  it("describe sin marca de género y en dos oraciones como máximo", () => {
    for (const emocion of todasLasEmociones()) {
      expect(emocion.descripcion).not.toMatch(/\//);
      expect(emocion.descripcion).not.toMatch(/\b\w+[oa]\(a\)/);
      const oraciones = emocion.descripcion
        .split(/(?<=[.?!])\s+/)
        .filter((o) => o.trim().length > 0);
      expect(oraciones.length).toBeLessThanOrEqual(2);
    }
  });
});

describe("orden alfabético", () => {
  it("ordena con localeCompare('es') sin ignorar preposiciones", () => {
    const deseadas = emocionesDeMazo("deseadas", "m");
    expect(formaDe(deseadas[0], "m")).toBe("A gusto");
    expect(formaDe(deseadas[1], "m")).toBe("Abierto");

    const noDeseadas = emocionesDeMazo("noDeseadas", "m");
    expect(formaDe(noDeseadas[0], "m")).toBe("A la defensiva");
    expect(formaDe(noDeseadas[1], "m")).toBe("Agotado");
  });

  it("da el mismo orden en las dos formas de trato", () => {
    for (const mazo of ["deseadas", "noDeseadas"] as const) {
      const masculino = emocionesDeMazo(mazo, "m").map((e) => e.id);
      const femenino = emocionesDeMazo(mazo, "f").map((e) => e.id);
      expect(femenino).toEqual(masculino);
    }
  });

  it("no ignora acentos", () => {
    expect(compararPalabras("Útil", "Utilidad")).not.toBe(0);
  });
});
