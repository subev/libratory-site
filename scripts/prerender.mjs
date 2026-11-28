import { readFile, rm, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { Articles, Books, Documents, Home, Languages, Learn, Mac, Presets, Reader, Study, Translations } from "../dist-ssr/entry-server.js";

const PAGES = [
  { route: "/", page: Home },
  { route: "/mac/", page: Mac },
  { route: "/reader/", page: Reader },
  { route: "/learn/", page: Learn },
  { route: "/articles/", page: Articles },
  { route: "/documents/", page: Documents },
  { route: "/languages/", page: Languages },
  { route: "/study/", page: Study },
  { route: "/books/", page: Books },
  { route: "/presets/", page: Presets },
  { route: "/translations/", page: Translations },
];

const sitemapEntries = [];
for (const { route, page } of PAGES) {
  const file = `dist${route}index.html`;
  const html = await readFile(file, "utf8");
  // renderToString, not renderToStaticMarkup: hydration needs the text-node markers
  const markup = renderToString(createElement(page));
  // The bundle stays: the live demos hydrate over this markup
  const prerendered = html.replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
  // A shell whose root div moved would otherwise ship un-prerendered on a green build
  if (prerendered === html) throw new Error(`${file}: no <div id="root"></div> to prerender into`);
  await writeFile(file, prerendered);
  const url = new URL(route, "https://libratory.dev").href;
  sitemapEntries.push(`  <url><loc>${url.replaceAll("&", "&amp;")}</loc></url>`);
}

await writeFile("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries.join("\n")}
</urlset>
`);

await rm("dist-ssr", { recursive: true, force: true });
