import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

const root = import.meta.dirname;

// Client build. The static HTML shell for every route is produced after both
// builds by scripts/build.mjs using the SSR bundle and Vite's manifest.
export default defineConfig({
  plugins: [react()],
  base: "/",
  publicDir: resolve(root, "public"),
  build: {
    outDir: resolve(root, "dist"),
    emptyOutDir: true,
    manifest: true,
    cssCodeSplit: false,
    rollupOptions: {
      input: {
        app: resolve(root, "src/main.tsx"),
      },
    },
  },
});
