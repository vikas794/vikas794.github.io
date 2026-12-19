import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

const root = import.meta.dirname;

// Server bundle used only at build time to render each route to static HTML.
export default defineConfig({
  plugins: [react()],
  base: "/",
  publicDir: false,
  build: {
    ssr: resolve(root, "src/entry-server.tsx"),
    outDir: resolve(root, "dist-ssr"),
    emptyOutDir: true,
    copyPublicDir: false,
    rollupOptions: {
      output: {
        entryFileNames: "entry-server.js",
      },
    },
  },
});
