import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // écoute sur 0.0.0.0 pour être accessible depuis ta machine
    port: 5173
  },
  preview: {
    host: true,
    port: 5173
  }
});
