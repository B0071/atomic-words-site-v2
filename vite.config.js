import { readdirSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { defineConfig } from "vite";
import { BASE, LANG_REDIRECT, fillLinks, footer, header, seoTags } from "./src/site.js";

const root = import.meta.dirname;
const SKIP = new Set(["node_modules", "dist", "public", "src", "scripts", "content", ".git"]);

/** Every index.html in the project is a page: home, features, download, the guides hub and each guide. */
function pages(dir = root, found = {}) {
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name)) continue;
    const full = join(dir, name);
    if (statSync(full).isDirectory()) pages(full, found);
    else if (name === "index.html") found[relative(root, dir) || "home"] = full;
  }
  return found;
}

const attr = (html, name) => html.match(new RegExp(`<body[^>]*\\s${name}="([^"]*)"`))?.[1];

/**
 * Puts the shared parts into each page's HTML at build time (and in dev): the header, the footer,
 * real hrefs for the bot and Mini App links, and the canonical / hreflang / Open Graph / Twitter tags.
 */
const shared = {
  name: "aw-shared",
  transformIndexHtml(html) {
    const page = attr(html, "data-page") ?? "";
    const path = attr(html, "data-path") ?? "";
    const image = attr(html, "data-og") ?? "og/home.png";
    const type = attr(html, "data-og-type") ?? "website";
    const lang = attr(html, "data-lang") ?? "en";
    const langs = (attr(html, "data-langs") ?? "en").split(",");
    // hreflang alternates are worked out from the English path: uz/guides/x/ → guides/x/.
    const enPath = lang === "en" ? path : path.replace(new RegExp(`^${lang}/`), "");
    const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "Atomic Words";
    const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "";
    // Links written from the site root ("/gift/", "/guides/x/") get the base path, so they work where the
    // site is served from a folder (GitHub Pages: /atomic-words-site-v2/). Assets are handled by Vite.
    const based = html.replace(new RegExp(`(<a\\b[^>]*?\\shref=")/(?!/|${BASE.slice(1)})`, "g"), `$1${BASE}`);
    return fillLinks(based)
      .replace("<div data-header></div>", header(page, lang, enPath, langs))
      .replace("<div data-footer></div>", footer(lang))
      .replace("</head>", `    ${seoTags({ path: enPath, lang, title, description, image, type, langs })}\n    ${LANG_REDIRECT}\n  </head>`);
  },
};

export default defineConfig({
  base: BASE,
  plugins: [shared],
  build: {
    rollupOptions: {
      input: Object.fromEntries(Object.entries(pages()).map(([k, v]) => [k.replaceAll("/", "-"), resolve(v)])),
    },
  },
});
