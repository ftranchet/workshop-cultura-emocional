import { describe, expect, it } from "vitest";
import { construirEnlace, parametrosDeEnlace } from "../enlace";

const BASE = "https://ftranchet.github.io/workshop-cultura-emocional/";

describe("parámetros de la dirección", () => {
  it("lee consigna y máximo del hash", () => {
    const { consigna, max } = parametrosDeEnlace(
      `${BASE}#/?c=${encodeURIComponent("¿Cómo venís esta semana?")}&n=3`,
    );
    expect(consigna).toBe("¿Cómo venís esta semana?");
    expect(max).toBe(3);
  });

  it("también los lee antes del hash", () => {
    const { consigna, max } = parametrosDeEnlace(`${BASE}?c=Hola&n=5#/`);
    expect(consigna).toBe("Hola");
    expect(max).toBe(5);
  });

  it("devuelve nulos cuando no hay parámetros", () => {
    expect(parametrosDeEnlace(`${BASE}#/`)).toEqual({ consigna: null, max: null });
  });

  it("ignora un máximo inválido en lugar de romper", () => {
    expect(parametrosDeEnlace(`${BASE}#/?n=7`).max).toBeNull();
    expect(parametrosDeEnlace(`${BASE}#/?n=tres`).max).toBeNull();
  });

  it("nunca rompe con un enlace mal formado", () => {
    expect(() => parametrosDeEnlace("no soy una dirección ???&&&")).not.toThrow();
    expect(parametrosDeEnlace("")).toEqual({ consigna: null, max: null });
  });

  it("recorta la consigna a 140 caracteres", () => {
    const larga = "a".repeat(300);
    expect(parametrosDeEnlace(`${BASE}#/?c=${larga}`).consigna).toHaveLength(140);
  });

  it("ignora una consigna que solo tiene espacios", () => {
    expect(parametrosDeEnlace(`${BASE}#/?c=%20%20%20`).consigna).toBeNull();
  });
});

describe("construir enlace", () => {
  it("arma una dirección que la propia aplicación puede leer", () => {
    const enlace = construirEnlace("¿Cómo llegás a esta reunión?", 3);
    expect(enlace.startsWith(`${BASE}#/?`)).toBe(true);
    expect(parametrosDeEnlace(enlace)).toEqual({
      consigna: "¿Cómo llegás a esta reunión?",
      max: 3,
    });
  });

  it("omite la consigna cuando está vacía", () => {
    expect(construirEnlace("", 5)).toBe(`${BASE}#/?n=5`);
  });
});
