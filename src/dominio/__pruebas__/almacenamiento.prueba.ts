import { describe, expect, it } from "vitest";
import {
  borrarTodo,
  escribirTema,
  escribirTrato,
  leerSeleccion,
  leerTema,
  leerTrato,
  normalizarComodin,
  recortarConsigna,
  seleccionInicial,
  validarSeleccion,
  validarTema,
} from "../almacenamiento";

describe("validar la selección guardada", () => {
  it("acepta una selección bien formada", () => {
    const guardada = { ...seleccionInicial(), deseadas: ["des-libre"] };
    expect(validarSeleccion(guardada)?.deseadas).toEqual(["des-libre"]);
  });

  it("descarta lo que no entiende en lugar de romper", () => {
    expect(validarSeleccion(null)).toBeNull();
    expect(validarSeleccion("{}")).toBeNull();
    expect(validarSeleccion({ version: 2 })).toBeNull();
    expect(validarSeleccion({})).toBeNull();
  });

  it("tira los identificadores que no existen o que son de otro mazo", () => {
    const validada = validarSeleccion({
      ...seleccionInicial(),
      deseadas: ["des-libre", "nod-invisible", "inventado", 42],
      noDeseadas: ["nod-invisible", "des-libre"],
    });
    expect(validada?.deseadas).toEqual(["des-libre"]);
    expect(validada?.noDeseadas).toEqual(["nod-invisible"]);
  });

  it("no repite identificadores", () => {
    const validada = validarSeleccion({
      ...seleccionInicial(),
      deseadas: ["des-libre", "des-libre"],
    });
    expect(validada?.deseadas).toEqual(["des-libre"]);
  });

  it("solo acepta 3 o 5 como máximo", () => {
    expect(validarSeleccion({ ...seleccionInicial(), max: 3 })?.max).toBe(3);
    expect(validarSeleccion({ ...seleccionInicial(), max: 9 })?.max).toBe(5);
  });

  it("vuelve a bienvenida si el paso guardado no existe", () => {
    expect(validarSeleccion({ ...seleccionInicial(), paso: "otra" })?.paso).toBe(
      "bienvenida",
    );
  });

  it("limita los comodines a tres por mazo", () => {
    const validada = validarSeleccion({
      ...seleccionInicial(),
      comodines: [
        { mazo: "deseadas", texto: "uno" },
        { mazo: "deseadas", texto: "dos" },
        { mazo: "deseadas", texto: "tres" },
        { mazo: "deseadas", texto: "cuatro" },
        { mazo: "noDeseadas", texto: "cinco" },
        { mazo: "otro", texto: "seis" },
      ],
    });
    expect(validada?.comodines).toHaveLength(4);
    expect(validada?.comodines.filter((c) => c.mazo === "deseadas")).toHaveLength(3);
  });
});

describe("almacenamiento sin disco", () => {
  // Estas pruebas corren en Node, sin `window`: es exactamente el caso de la
  // navegación privada donde `localStorage` no está disponible. La aplicación
  // tiene que seguir funcionando en memoria.
  it("recuerda dentro de la sesión aunque no haya dónde guardar", () => {
    escribirTrato("f");
    expect(leerTrato()).toBe("f");
    escribirTema("oscuro");
    expect(leerTema()).toBe("oscuro");
  });

  it("un borrado se recuerda tan bien como una escritura", () => {
    escribirTema("oscuro");
    escribirTema("auto"); // «auto» se guarda borrando la clave
    expect(leerTema()).toBe("auto");
  });

  it("borrar todo deja el dispositivo como recién llegado", () => {
    escribirTrato("m");
    escribirTema("claro");
    borrarTodo();
    expect(leerTrato()).toBeNull();
    expect(leerTema()).toBe("auto");
    expect(leerSeleccion()).toBeNull();
  });
});

describe("tema guardado", () => {
  it("acepta los tres valores", () => {
    expect(validarTema("auto")).toBe("auto");
    expect(validarTema("claro")).toBe("claro");
    expect(validarTema("oscuro")).toBe("oscuro");
  });

  it("cae en automático ante cualquier otra cosa", () => {
    // Automático es el valor por defecto: seguir al sistema es lo que quiere
    // casi todo el mundo y es lo que hace la aplicación si no entiende lo
    // que hay guardado.
    expect(validarTema(null)).toBe("auto");
    expect(validarTema("dark")).toBe("auto");
    expect(validarTema(1)).toBe("auto");
    expect(validarTema(undefined)).toBe("auto");
  });
});

describe("normalización de texto", () => {
  it("recorta el comodín a 40 caracteres y saca los saltos de línea", () => {
    expect(normalizarComodin("a\nb")).toBe("a b");
    expect(normalizarComodin("x".repeat(80))).toHaveLength(40);
    expect(normalizarComodin("   ")).toBe("");
    expect(normalizarComodin(7)).toBe("");
  });

  it("no recorta espacios mientras se escribe la consigna", () => {
    expect(recortarConsigna("¿Cómo venís ")).toBe("¿Cómo venís ");
    expect(recortarConsigna("a".repeat(200))).toHaveLength(140);
  });
});
