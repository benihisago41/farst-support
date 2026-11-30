import path from "path";

import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// A static site: `vite build` outputs plain files to dist/, hosted anywhere
// (GitHub Pages passes --base=/<repo>/; see .github/workflows/deploy.yml).
export default defineConfig({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
  envPrefix: ["VITE_"],
});
