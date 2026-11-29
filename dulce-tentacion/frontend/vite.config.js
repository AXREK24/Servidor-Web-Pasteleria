import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// En local, /api se reenvía al backend (npm run dev y npm run preview)
const proxy = {
  "/api": { target: "http://127.0.0.1:4000", changeOrigin: true },
};

// En GitHub Codespaces el servidor escucha en todas las interfaces y acepta
// el dominio *.app.github.dev con el que se comparte el enlace.
const inCodespaces = Boolean(process.env.CODESPACES);
const net = {
  host: inCodespaces ? true : "127.0.0.1",
  allowedHosts: inCodespaces ? [".app.github.dev"] : undefined,
};

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173, proxy, ...net,
    // Carpetas de herramientas locales: no recargar al cambiar
    watch: { ignored: ["**/.taste-skill/**", "**/.lighthouse/**", "**/scripts/originals/**"] },
  },
  preview: { port: 4173, proxy, ...net },
  build: {
    target: "es2020",
    cssCodeSplit: true,
  },
});
