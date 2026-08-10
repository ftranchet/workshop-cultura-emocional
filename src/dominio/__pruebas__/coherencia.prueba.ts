import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  CLAVE_ACTUAL,
  CLAVE_PISTA,
  CLAVE_TEMA,
  CLAVE_TRATO,
} from "../almacenamiento";
import { COLOR_BARRA, URL_APP } from "../constantes";
import { COLORES_LIENZO } from "../compartir";

/**
 * Hay tres literales que, por necesidad, viven en más de un archivo:
 *
 *   - la ruta base, en vite.config.ts y dentro de URL_APP;
 *   - la clave del tema y los colores de barra, en index.html y en el dominio.
 *
 * El script de index.html corre antes de que exista un módulo que importar, y
 * `base` de Vite se resuelve en tiempo de compilación. Ninguna de las dos
 * duplicaciones se puede eliminar, pero las dos se pueden vigilar: si alguien
 * renombra la constante y no toca el HTML, la aplicación sigue compilando y
 * falla en silencio —el tema deja de recordarse, o la página sale en blanco
 * al publicar—. Estas pruebas convierten ese silencio en un error rojo.
 */

const leer = (ruta: string) =>
  readFileSync(fileURLToPath(new URL(`../../../${ruta}`, import.meta.url)), "utf8");

describe("index.html y el dominio no se separan", () => {
  const html = leer("index.html");

  it("el script de arranque usa la misma clave de almacenamiento", () => {
    expect(html).toContain(`"${CLAVE_TEMA}"`);
  });

  it("y los mismos colores de barra", () => {
    expect(html).toContain(COLOR_BARRA.claro);
    expect(html).toContain(COLOR_BARRA.oscuro);
  });

  it("deja el tema resuelto en data-tema antes del primer pintado", () => {
    // estilos.css tiene un único bloque oscuro porque cuenta con esto.
    expect(html).toContain("data-tema");
    expect(html).toContain("prefers-color-scheme: dark");
  });

  it("no usa rutas absolutas: romperían la publicación en GitHub Pages", () => {
    const absolutas = html.match(/(?:href|src)="\/[^"]*"/g) ?? [];
    expect(absolutas).toEqual([]);
  });
});

describe("la ruta base es una sola", () => {
  const viteConfig = leer("vite.config.ts");
  const base = viteConfig.match(/const BASE = "([^"]+)"/)?.[1];

  it("está declarada en vite.config.ts", () => {
    expect(base).toBeTruthy();
    expect(base).toMatch(/^\/.*\/$/);
  });

  it("URL_APP cuelga de esa misma ruta", () => {
    expect(URL_APP.endsWith(base as string)).toBe(true);
    expect(URL_APP.startsWith("https://")).toBe(true);
  });
});

describe("la imagen no se separa de la aplicación", () => {
  const css = leer("src/estilos.css");
  const claro = css.slice(0, css.indexOf('[data-tema="oscuro"]'));

  it("cada color del lienzo existe como token del tema claro", () => {
    // El lienzo no lee CSS, así que repite los valores. Si la paleta cambia y
    // esto no, la imagen que llega al chat deja de parecerse a la pantalla.
    for (const [nombre, valor] of Object.entries(COLORES_LIENZO)) {
      expect(claro.includes(valor), `${nombre} (${valor}) no está en el tema claro`).toBe(
        true,
      );
    }
  });

  it("la imagen no usa la paleta oscura", () => {
    const oscuro = css.slice(css.indexOf('[data-tema="oscuro"]'));
    for (const valor of Object.values(COLORES_LIENZO)) {
      expect(oscuro.includes(valor)).toBe(false);
    }
  });
});

describe("las claves de almacenamiento están documentadas", () => {
  const doc = leer("docs/tecnica/arquitectura.md");

  it("la tabla de arquitectura las lista a todas", () => {
    for (const clave of [CLAVE_TRATO, CLAVE_ACTUAL, CLAVE_PISTA, CLAVE_TEMA]) {
      expect(doc.includes(clave), `falta ${clave} en la documentación`).toBe(true);
    }
  });
});

describe("estilos.css cubre los dos temas", () => {
  const css = leer("src/estilos.css");

  it("define el bloque oscuro sobre data-tema", () => {
    expect(css).toContain('[data-tema="oscuro"]');
  });

  it("redefine todos los tokens de color en oscuro", () => {
    const bloque = css.slice(css.indexOf('[data-tema="oscuro"]'));
    const oscuro = new Set(bloque.match(/--color-[\w-]+(?=:)/g) ?? []);
    const claro = new Set(
      (css.slice(0, css.indexOf('[data-tema="oscuro"]')).match(
        /--color-[\w-]+(?=:)/g,
      ) ?? []),
    );
    const faltantes = [...claro].filter((token) => !oscuro.has(token));
    expect(faltantes).toEqual([]);
  });
});
