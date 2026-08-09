import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";

/**
 * La ruta base es el valor del que cuelga todo lo demás.
 *
 * Es el error número uno al publicar una aplicación de Vite en GitHub Pages:
 * el valor por defecto es "/", la página carga en blanco y todos los archivos
 * dan 404. Se define una sola vez, acá, y tiene que coincidir con el nombre
 * del repositorio.
 *
 * Si algún día hay dominio propio: se cambia esto a "/", `URL_APP` en
 * src/dominio/constantes.ts y se agrega un archivo CNAME. Nada más.
 */
const BASE = "/workshop-cultura-emocional/";

const paquete = JSON.parse(
  readFileSync(fileURLToPath(new URL("./package.json", import.meta.url)), "utf8"),
) as { version: string };

export default defineConfig({
  base: BASE,
  plugins: [
    react(),
    tailwind(),
    VitePWA({
      registerType: "autoUpdate",
      injectRegister: "auto",
      includeAssets: ["favicon.svg", "icono-180.png", "icono-32.png"],
      manifest: {
        id: BASE,
        // start_url y scope iguales a la ruta base, o el trabajador de
        // servicio registra fuera de alcance y la aplicación no funciona
        // sin conexión.
        start_url: BASE,
        scope: BASE,
        name: "Workshop de cultura emocional",
        short_name: "Emociones",
        description:
          "Elegí emociones que querés sentir y emociones que no, y compartilas con tu equipo.",
        lang: "es-AR",
        dir: "ltr",
        display: "standalone",
        orientation: "any",
        background_color: "#FBF9F5",
        theme_color: "#FBF9F5",
        categories: ["productivity", "education"],
        icons: [
          { src: "icono-192.png", sizes: "192x192", type: "image/png" },
          { src: "icono-512.png", sizes: "512x512", type: "image/png" },
          {
            src: "icono-maskable-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
      },
      workbox: {
        // Todo el contenido va empaquetado; no se pide nada en ejecución.
        globPatterns: ["**/*.{js,css,html,png,svg,webmanifest}"],
        cleanupOutdatedCaches: true,
        clientsClaim: true,
        skipWaiting: true,
      },
    }),
  ],
  define: {
    __VERSION_APP__: JSON.stringify(paquete.version),
    __FECHA_BUILD__: JSON.stringify(new Date().toISOString().slice(0, 10)),
  },
  build: {
    target: "es2020",
    assetsInlineLimit: 0,
  },
  test: {
    environment: "node",
    include: ["src/**/*.prueba.ts"],
  },
});
