import react from "@vitejs/plugin-react";
import { readFileSync, writeFileSync } from "node:fs";
import { defineConfig } from "vite";

// The demo shows the MCP server's own board, so copy the newest one each time the site starts or builds.
// Search engines should list the website, not the board on its own.
const extras = '<meta name="robots" content="noindex">\n<style>@font-face { font-family: Inter; src: url(./inter.woff2); font-weight: 100 900; }</style>\n';
const board = readFileSync(new URL("../server/board.html", import.meta.url), "utf8");
writeFileSync(new URL("./public/board.html", import.meta.url), board.replace("<title>", extras + "<title>"));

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
