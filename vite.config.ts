import { existsSync } from "node:fs";
import type { Connect } from "vite";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { NAMED, READERS } from "./src/content/compare.ts";

// The pages that name another reader are built only while the site may name them
const readers = NAMED ? Object.fromEntries(Object.keys(READERS).map((reader) => [`compare-${reader}`, `compare/${reader}/index.html`])) : {};

// Pages answers /learn with a 308 to /learn/; without this the dev server falls back to the home page
const trailingSlash: Connect.NextHandleFunction = (req, res, next) => {
  const path = req.url?.split("?")[0] ?? "/";
  const dir = path.slice(1);
  if (dir && !dir.includes(".") && !path.endsWith("/") && [dir, `public/${dir}`].some((d) => existsSync(`${d}/index.html`))) {
    res.writeHead(308, { Location: `${path}/${req.url!.slice(path.length)}` });
    res.end();
    return;
  }
  next();
};

export default defineConfig({
  plugins: [
    tailwindcss(),
    {
      name: "trailing-slash",
      configureServer: (server) => void server.middlewares.use(trailingSlash),
      configurePreviewServer: (server) => void server.middlewares.use(trailingSlash),
    },
  ],
  server: { port: 3040 },
  // No router: a second page is a second entry, and Pages serves /reader/ from its own index.html
  build: {
    rollupOptions: {
      input: { main: "index.html", mac: "mac/index.html", reader: "reader/index.html", learn: "learn/index.html", books: "books/index.html", study: "study/index.html", languages: "languages/index.html", documents: "documents/index.html", articles: "articles/index.html", presets: "presets/index.html", translations: "translations/index.html", compare: "compare/index.html", ...readers },
    },
  },
});
