import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// En local, /api se reenvía al backend (npm run dev y npm run preview)
const proxy = {
  "/api": { target: "http://localhost:4000", changeOrigin: true },
};

export default defineConfig({
  plugins: [react()],
  server: { port: 5173, proxy },
  preview: { port: 4173, proxy },
  build: {
    target: "es2020",
    cssCodeSplit: true,
  },
});
