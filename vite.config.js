import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { defineConfig } from "vite";
import { aboutHtml, followHtml } from "./src/company.js";
import { integrationsHtml } from "./src/integrations.js";
import { onetoolHtml } from "./src/onetool.js";
import { faqHtml } from "./src/faq.js";
import { ideaHtml } from "./src/idea.js";
import { demoPageHtml, homeDemo } from "./src/live-demo.js";
import { pricingHtml } from "./src/pricing.js";
import { whatsNewHtml } from "./src/whats-new-page.js";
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

/**
 * Bekhruz's note on the home page. It is built in only once his approved letter is in
 * content/founder/<lang>.html and his photo is in public/founder.jpg; until then the slot stays empty,
 * so a draft is never published.
 */
const FOUNDER_HEAD = {
  en: { eyebrow: "A note from the founder", sign: "Bekhruz, teacher and maker of Atomic Words", alt: "Bekhruz, the founder of Atomic Words" },
  ru: { eyebrow: "Слово от основателя", sign: "Бехруз, учитель и создатель Atomic Words", alt: "Бехруз, основатель Atomic Words" },
  uz: { eyebrow: "Asoschidan bir necha soʻz", sign: "Behruz, o‘qituvchi va Atomic Words yaratuvchisi", alt: "Behruz, Atomic Words asoschisi" },
};
function founder(lang) {
  const letter = join(root, "content/founder", `${lang}.html`);
  if (!existsSync(letter) || !existsSync(join(root, "public/founder.jpg"))) return "";
  const t = FOUNDER_HEAD[lang] ?? FOUNDER_HEAD.en;
  return `<section class="section founder" aria-labelledby="founder-h">
        <div class="wrap founder-grid">
          <img class="founder-photo" src="/founder.jpg" alt="${t.alt}" width="320" height="400" loading="lazy" />
          <div class="founder-letter">
            <span class="eyebrow">${t.eyebrow}</span>
            ${readFileSync(letter, "utf8").trim()}
            <p class="founder-sign">${t.sign}</p>
          </div>
        </div>
      </section>`;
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
    // The pricing block comes from src/pricing.js, so prices live in one place.
    // The live demo page, and the home page's demo spot once the live demo is ready (src/live-demo.js).
    if (html.includes("<div data-demo-page></div>")) {
      const home = readFileSync(resolve(lang === "en" ? "index.html" : `${lang}/index.html`), "utf8");
      html = html.replace("<div data-demo-page></div>", () => demoPageHtml(lang, BASE, home));
    }
    if (page === "home") html = homeDemo(html, lang, BASE);
    html = html.replace(/<div data-pricing(?:="(h1|h2)")?><\/div>/g, (_, h) => pricingHtml(lang, { heading: h || "h2" }));
    html = html.replace("<div data-about></div>", () => aboutHtml(lang, BASE)).replace("<div data-follow></div>", () => followHtml(lang)).replace("<div data-whats-new></div>", () => whatsNewHtml(lang)).replace("<div data-integrations></div>", () => integrationsHtml(lang))
      .replace(/<div data-onetool(="page")?><\/div>/, (_, p) => onetoolHtml(lang, { page: !!p, base: BASE }))
      .replace(/<div data-faq(="page")?><\/div>/, (_, p) => faqHtml(lang, { page: !!p, base: BASE }))
      .replace("<div data-idea></div>", () => ideaHtml(lang, page || "home"));
    const based = html.replace(new RegExp(`(<a\\b[^>]*?\\shref=")/(?!/|${BASE.slice(1)})`, "g"), `$1${BASE}`);
    return fillLinks(based)
      .replace("<div data-header></div>", header(page, lang, enPath, langs))
      .replace("<div data-footer></div>", footer(lang))
      .replace("<div data-founder></div>", founder(lang))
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
