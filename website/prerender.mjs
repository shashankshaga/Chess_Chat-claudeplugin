// Puts the finished page text into docs/index.html, so search engines and
// link previews can read it without running JavaScript.
import { readFileSync, writeFileSync } from "node:fs";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import App, { structuredData } from "./node_modules/.prerender/App.js";

const file = new URL("../docs/index.html", import.meta.url);
const data = JSON.stringify(structuredData).replaceAll("<", "\\u003c");
const html = readFileSync(file, "utf8")
  .replace("<!--app-->", () => renderToString(createElement(App)))
  .replace("<!--structured-data-->", () => `<script type="application/ld+json">${data}</script>`);
writeFileSync(file, html);
console.log("Pre-rendered docs/index.html");
