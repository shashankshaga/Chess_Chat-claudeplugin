import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// The finished site goes in ../docs, which GitHub Pages can serve.
// emptyOutDir stays off because docs/ also holds the README's board.png.
export default defineConfig(({ isSsrBuild }) => ({
  base: "./",
  plugins: [react()],
  build: {
    outDir: "../docs",
    emptyOutDir: false,
    copyPublicDir: !isSsrBuild,
    rollupOptions: isSsrBuild
      ? {}
      : { output: { entryFileNames: "assets/app.js", assetFileNames: "assets/[name][extname]" } },
  },
}));
