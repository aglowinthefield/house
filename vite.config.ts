import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// The hub is the site root. `shadcn build` writes the registry JSON into public/r, which ships beside it.
export default defineConfig({
  root: "hub",
  base: "/house/",
  publicDir: "../public",
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": fileURLToPath(new URL(".", import.meta.url)) } },
  build: { outDir: "../dist", emptyOutDir: true },
});
