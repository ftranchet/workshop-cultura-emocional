import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { ProveedorApp } from "./estado/contexto";
import "./estilos.css";

const raiz = document.getElementById("raiz");
if (!raiz) throw new Error("Falta el nodo #raiz en index.html");

createRoot(raiz).render(
  <StrictMode>
    <ProveedorApp>
      <App />
    </ProveedorApp>
  </StrictMode>,
);
