/**
 * Genera los íconos PNG de la aplicación.
 *
 * Sin dependencias: se dibuja con distancias con signo y se codifica el PNG
 * con `zlib`, que viene con Node. Una biblioteca de imágenes sería una pieza
 * más para mantener y esto se corre una vez cada tanto.
 *
 *   node herramientas/generar-iconos.mjs
 *
 * El dibujo es el mismo de favicon.svg: dos cartas, una arena y una fría.
 * Sin caras, sin íconos de emoción, sin ilustraciones de personas.
 */
import { deflateSync } from "node:zlib";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..");
const SALIDA = join(RAIZ, "public");

const COLORES = {
  tinta: [28, 26, 23, 255],
  papel: [251, 249, 245, 255],
  arena: [233, 213, 180, 255],
  frio: [183, 201, 216, 255],
};

/* ------------------------------------------------------------- dibujo */

function distanciaRectRedondeado(px, py, x, y, ancho, alto, radio) {
  const cx = x + ancho / 2;
  const cy = y + alto / 2;
  const dx = Math.abs(px - cx) - ancho / 2 + radio;
  const dy = Math.abs(py - cy) - alto / 2 + radio;
  const fuera = Math.hypot(Math.max(dx, 0), Math.max(dy, 0));
  const dentro = Math.min(Math.max(dx, dy), 0);
  return fuera + dentro - radio;
}

function mezclar(destino, indice, color, cobertura) {
  if (cobertura <= 0) return;
  const a = cobertura;
  for (let canal = 0; canal < 3; canal += 1) {
    destino[indice + canal] =
      destino[indice + canal] * (1 - a) + color[canal] * a;
  }
  destino[indice + 3] = destino[indice + 3] * (1 - a) + color[3] * a;
}

function dibujar(tam, { enmascarable }) {
  const pixeles = new Float32Array(tam * tam * 4);
  const u = (v) => v * tam;

  // Formas en coordenadas relativas al lado.
  const fondo = enmascarable
    ? { x: -0.1, y: -0.1, w: 1.2, h: 1.2, r: 0 }
    : { x: 0, y: 0, w: 1, h: 1, r: 0.22 };

  // En el ícono enmascarable el contenido vive dentro del 60 % central.
  const escala = enmascarable ? 0.74 : 1;
  const centrar = (v) => 0.5 + (v - 0.5) * escala;

  const cartaA = {
    x: centrar(0.2),
    y: centrar(0.27),
    w: 0.33 * escala,
    h: 0.5 * escala,
    r: 0.055 * escala,
  };
  const halo = {
    x: centrar(0.43) - 0.025 * escala,
    y: centrar(0.21) - 0.025 * escala,
    w: (0.33 + 0.05) * escala,
    h: (0.5 + 0.05) * escala,
    r: 0.08 * escala,
  };
  const cartaB = {
    x: centrar(0.43),
    y: centrar(0.21),
    w: 0.33 * escala,
    h: 0.5 * escala,
    r: 0.055 * escala,
  };

  const capas = [
    [fondo, COLORES.tinta],
    [cartaA, COLORES.arena],
    [halo, COLORES.tinta],
    [cartaB, COLORES.frio],
  ];

  for (let y = 0; y < tam; y += 1) {
    for (let x = 0; x < tam; x += 1) {
      const indice = (y * tam + x) * 4;
      const px = x + 0.5;
      const py = y + 0.5;
      for (const [forma, color] of capas) {
        const d = distanciaRectRedondeado(
          px,
          py,
          u(forma.x),
          u(forma.y),
          u(forma.w),
          u(forma.h),
          u(forma.r),
        );
        mezclar(pixeles, indice, color, Math.min(Math.max(0.5 - d, 0), 1));
      }
    }
  }

  const bytes = Buffer.alloc(tam * tam * 4);
  for (let i = 0; i < pixeles.length; i += 1) {
    bytes[i] = Math.round(Math.min(255, Math.max(0, pixeles[i])));
  }
  return bytes;
}

/* --------------------------------------------------------------- PNG */

const TABLA_CRC = (() => {
  const tabla = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    tabla[n] = c >>> 0;
  }
  return tabla;
})();

function crc32(buffer) {
  let c = 0xffffffff;
  for (const byte of buffer) c = TABLA_CRC[(c ^ byte) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function trozo(tipo, datos) {
  const largo = Buffer.alloc(4);
  largo.writeUInt32BE(datos.length);
  const cuerpo = Buffer.concat([Buffer.from(tipo, "latin1"), datos]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(cuerpo));
  return Buffer.concat([largo, cuerpo, crc]);
}

function codificarPng(tam, rgba) {
  const cabecera = Buffer.alloc(13);
  cabecera.writeUInt32BE(tam, 0);
  cabecera.writeUInt32BE(tam, 4);
  cabecera[8] = 8; // profundidad
  cabecera[9] = 6; // RGBA
  cabecera[10] = 0;
  cabecera[11] = 0;
  cabecera[12] = 0;

  const crudo = Buffer.alloc(tam * (tam * 4 + 1));
  for (let y = 0; y < tam; y += 1) {
    crudo[y * (tam * 4 + 1)] = 0; // filtro «ninguno»
    rgba.copy(crudo, y * (tam * 4 + 1) + 1, y * tam * 4, (y + 1) * tam * 4);
  }

  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    trozo("IHDR", cabecera),
    trozo("IDAT", deflateSync(crudo, { level: 9 })),
    trozo("IEND", Buffer.alloc(0)),
  ]);
}

/* ------------------------------------------------------------ ejecución */

mkdirSync(SALIDA, { recursive: true });

const archivos = [
  ["icono-32.png", 32, false],
  ["icono-180.png", 180, false],
  ["icono-192.png", 192, false],
  ["icono-512.png", 512, false],
  ["icono-maskable-512.png", 512, true],
];

for (const [nombre, tam, enmascarable] of archivos) {
  const png = codificarPng(tam, dibujar(tam, { enmascarable }));
  writeFileSync(join(SALIDA, nombre), png);
  console.log(`${nombre.padEnd(24)} ${tam}×${tam}  ${png.length} bytes`);
}
