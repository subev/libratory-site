import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { Articles, Books, Compare, CompareReader, Documents, Home, HUB, HUB_HEAD, Languages, Learn, Mac, NAMED, Presets, Reader, READERS, Study, Translations, blanks, built, copyFor, NAMES, path } from "../dist-ssr/entry-server.js";

const SITE = "https://libratory.dev";
const url = (route) => new URL(route, SITE).href;

// A page with a topic is also built in every other language src/languages.ts lists for it, from the English shell
const PAGES = [
  { route: "/", page: Home, topic: "home" },
  { route: "/mac/", page: Mac },
  { route: "/reader/", page: Reader },
  { route: "/learn/", page: Learn },
  { route: "/articles/", page: Articles },
  { route: "/documents/", page: Documents },
  { route: "/languages/", page: Languages },
  { route: "/study/", page: Study },
  { route: "/books/", page: Books },
  { route: "/presets/", page: Presets, topic: "presets" },
  { route: "/translations/", page: Translations, topic: "translations" },
  ...comparePages(),
];


/** The comparison hub, and while it may name other readers, a page per reader; each carries its own head tags */
function comparePages() {
  const hub = "/compare/";
  const head = NAMED ? HUB_HEAD.named : HUB_HEAD.plain;
  // The short answers are on the page only in the unnamed demo, so only it claims them
  const faq = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url(hub)}#webpage`,
    url: url(hub),
    name: head.title,
    description: head.description,
    publisher: { "@id": `${SITE}/#organization` },
    ...(NAMED ? {} : {
      mainEntity: {
        "@type": "FAQPage",
        mainEntity: HUB.answers.items.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
      },
    }),
  };
  const readers = NAMED ? Object.entries(READERS).map(([reader, page]) => ({
    route: `${hub}${reader}/`,
    page: CompareReader,
    props: { reader },
    head: page,
    data: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Compare", item: url(hub) },
        { "@type": "ListItem", position: 2, name: page.heading, item: url(`${hub}${reader}/`) },
      ],
    },
  })) : [];
  return [{ route: hub, page: Compare, head, data: faq }, ...readers];
}

/** An English page whose title, description and structured data come from its content file */
function retitle(shell, { title, description }, data, file) {
  let html = swap(shell, /<title>[^<]*<\/title>/, `<title>${escape(title)}</title>`, file);
  const tags = [["name", "description", description], ["property", "og:title", title], ["property", "og:description", description], ["name", "twitter:title", title], ["name", "twitter:description", description]];
  for (const [attribute, key, value] of tags) {
    html = swap(html, new RegExp(`<meta ${attribute}="${key}" content="[^"]*" />`), `<meta ${attribute}="${key}" content="${escape(value)}" />`, file);
  }
  // Escaped, a < in the text cannot close the script early
  const json = JSON.stringify(data, null, 2).replaceAll("<", "\\u003c").replaceAll("\n", "\n    ");
  return swap(html, /<\/head>/, `  <script type="application/ld+json">\n    ${json}\n    </script>\n  </head>`, file);
}

const escape = (text) => text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

/** The same page in each language it is built in, and x-default at the English one */
function alternates(topic) {
  const languages = built(topic);
  if (languages.length < 2) return [];
  return [
    ...languages.map((language) => ({ hreflang: language, href: url(path(topic, language)) })),
    { hreflang: "x-default", href: url(path(topic, "en")) },
  ];
}

/** Replaces the one tag the pattern matches; a shell whose head changed shape fails the build rather than ship English tags on another language */
function swap(html, pattern, replacement, file) {
  const found = html.match(new RegExp(pattern.source, "g"))?.length ?? 0;
  if (found !== 1) throw new Error(`${file}: expected one ${pattern}, found ${found}`);
  return html.replace(pattern, () => replacement);
}

function localize(shell, topic, language, file) {
  const copy = copyFor(language)[topic];
  const href = url(path(topic, language));
  let html = shell;
  html = swap(html, /<html lang="[^"]*">/, `<html lang="${language}">`, file);
  html = swap(html, /<title>[^<]*<\/title>/, `<title>${escape(copy.title)}</title>`, file);
  html = swap(html, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${escape(copy.description)}" />`, file);
  for (const [key, value] of [["og:title", copy.title], ["og:description", copy.description], ["og:url", href], ["og:locale", NAMES[language].locale]]) {
    html = swap(html, new RegExp(`<meta property="${key}" content="[^"]*" />`), `<meta property="${key}" content="${escape(value)}" />`, file);
  }
  for (const [key, value] of [["twitter:title", copy.title], ["twitter:description", copy.description]]) {
    html = swap(html, new RegExp(`<meta name="${key}" content="[^"]*" />`), `<meta name="${key}" content="${escape(value)}" />`, file);
  }
  const links = [`<link rel="canonical" href="${href}" />`, ...alternates(topic).map((link) => `<link rel="alternate" hreflang="${link.hreflang}" href="${link.href}" />`)];
  return swap(html, /<link rel="canonical" href="[^"]*" \/>/, links.join("\n    "), file);
}

const sitemapEntries = [];
for (const { route, page, topic, props = null, head, data } of PAGES) {
  const shell = await readFile(`dist${route}index.html`, "utf8");
  if (topic && path(topic, "en") !== route) throw new Error(`${route}: src/languages.ts puts ${topic} at ${path(topic, "en")}`);

  for (const language of topic ? built(topic) : ["en"]) {
    const target = topic ? path(topic, language) : route;
    const file = `dist${target}index.html`;
    if (topic) {
      const missing = blanks(topic, language);
      if (missing.length) throw new Error(`${target}: empty ${missing.join(", ")}`);
    }
    const html = topic ? localize(shell, topic, language, file) : head ? retitle(shell, head, data, file) : shell;
    // renderToString, not renderToStaticMarkup: hydration needs the text-node markers
    const markup = renderToString(createElement(page, topic ? { language } : props));
    // The bundle stays: the live demos hydrate over this markup
    const prerendered = html.replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
    // A shell whose root div moved would otherwise ship un-prerendered on a green build
    if (prerendered === html) throw new Error(`${file}: no <div id="root"></div> to prerender into`);
    await mkdir(`dist${target}`, { recursive: true });
    await writeFile(file, prerendered);

    const loc = `<loc>${escape(url(target))}</loc>`;
    const links = topic ? alternates(topic).map((link) => `\n    <xhtml:link rel="alternate" hreflang="${link.hreflang}" href="${escape(link.href)}" />`).join("") : "";
    sitemapEntries.push(links ? `  <url>${loc}${links}\n  </url>` : `  <url>${loc}</url>`);
  }
}

await writeFile("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemapEntries.join("\n")}
</urlset>
`);

await rm("dist-ssr", { recursive: true, force: true });
