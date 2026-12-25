// Everything the pages share, as plain data and HTML strings. The build (vite.config.js) uses it to put the
// header, footer and meta tags into every page's HTML, so search engines and AI crawlers see them
// without running any script.

/** Where the site lives. Change it once when the site moves to its own domain. */
export const SITE_URL = "https://b0071.github.io/atomic-words-site-v2/";
export const BASE = new URL(SITE_URL).pathname; // "/atomic-words-site-v2/"
export const SITE_NAME = "Atomic Words";

export const BOT_URL = "https://t.me/atomic_words_bot";
export const APP_URL = "https://t.me/atomic_words_bot?startapp";
export const CHANNEL_URL = "https://t.me/atomicwordstips";
/**
 * The gift flow in the bot. The app team is building it now: confirm both start parameters with them
 * before launch. "gift" opens Buy a gift; "gift_bulk" starts a chat about codes for a class or school.
 */
export const GIFT_URL = "https://t.me/atomic_words_bot?start=gift";
export const BULK_URL = "https://t.me/atomic_words_bot?start=gift_bulk";
/** The buy form opens the Mini App's gift flow with the order in startapp=gift-<base64url JSON>. To confirm with the app team. */
export const GIFT_APP_URL = "https://t.me/atomic_words_bot?startapp=";
/**
 * Opens the Invites screen in the Mini App. The app opens views from ?view=invite today, but reads
 * startapp only for release links, so it needs "invite" added there: confirm with the app team.
 */
export const INVITE_URL = "https://t.me/atomic_words_bot?startapp=invite";
export const MY_GIFTS_URL = "https://t.me/atomic_words_bot?startapp=gifts";
/**
 * Gift prices in som, per plan in months. These copy the app's current Premium prices (src/billing/plans.ts),
 * which are still placeholders until the owner sets them: keep the two in step.
 */
export const GIFT_PRICES = { 1: 29_000, 3: 79_000, 12: 249_000 };
export const OLD_SITE_URL = "https://b0071.github.io/atomic-words-site/";

/** Languages the site is (or will be) written in. Guides in uz and ru go under /uz/ and /ru/ later. */
export const LANGS = ["en"];
export const PLANNED_LANGS = ["en", "uz", "ru"];

const NAV = [
  ["home", "Home", ""],
  ["features", "Features", "features/"],
  ["guides", "Guides", "guides/"],
  ["gift", "Gift cards", "gift/"],
  ["download", "Download", "download/"],
];

const ext = 'target="_blank" rel="noopener"';
const logo = `<img src="${BASE}logo.svg" alt="" width="34" height="18">`;

export function header(page) {
  const links = NAV.map(
    ([key, label, path]) =>
      `<a href="${BASE}${path}"${key === page ? ' aria-current="page"' : ""}>${label}</a>`,
  ).join("");
  return `<header class="site-header">
    <div class="wrap header-row">
      <a class="brand" href="${BASE}" aria-label="Atomic Words home">${logo}<span>Atomic Words</span></a>
      <nav class="header-nav" aria-label="Main">${links}</nav>
      <div class="header-actions">
        <a class="btn btn-ghost hide-sm" href="${APP_URL}" ${ext}>Open the Mini App</a>
        <a class="btn btn-primary" href="${BOT_URL}" ${ext}>Start free</a>
        <button class="menu-btn" type="button" aria-expanded="false" aria-controls="phone-menu" aria-label="Menu">
          <span></span><span></span>
        </button>
      </div>
    </div>
    <nav class="phone-menu" id="phone-menu" aria-label="Main" hidden>
      ${links}
      <a href="${BASE}invite/">Invite friends</a>
      <a href="${CHANNEL_URL}" ${ext}>Tips channel</a>
      <a class="btn btn-ghost" href="${APP_URL}" ${ext}>Open the Mini App</a>
    </nav>
  </header>`;
}

export function footer() {
  const col = (title, items) =>
    `<div><h2 class="footer-title">${title}</h2>${items
      .map(([label, href, outside]) => `<a href="${href}"${outside ? ` ${ext}` : ""}>${label}</a>`)
      .join("")}</div>`;
  return `<footer class="site-footer">
    <div class="wrap footer-grid">
      <div class="footer-brand">
        <a class="brand" href="${BASE}">${logo}<span>Atomic Words</span></a>
        <p>Words you keep, one brick at a time. Lives in Telegram, on every screen you use.</p>
      </div>
      ${col("Product", [
        ["Features", `${BASE}features/`],
        ["Download", `${BASE}download/`],
        ["Gift cards", `${BASE}gift/`],
        ["How gifts work", `${BASE}gift/learn/`],
        ["Invite friends", `${BASE}invite/`],
        ["Current site", OLD_SITE_URL, true],
      ])}
      ${col("Learn", [
        ["Guides", `${BASE}guides/`],
        ["Tips channel", CHANNEL_URL, true],
        ["Tips on the web", `${OLD_SITE_URL}tips/`, true],
      ])}
      ${col("Open", [
        ["Telegram bot", BOT_URL, true],
        ["Mini App", APP_URL, true],
      ])}
    </div>
    <div class="wrap footer-base">
      <span>© 2026 Atomic Words</span>
      <span>Prototype v2 · app screens are from the real Mini App with sample words</span>
    </div>
  </footer>`;
}

const LINKS = { bot: BOT_URL, app: APP_URL, channel: CHANNEL_URL, gift: GIFT_URL, bulk: BULK_URL, mygifts: MY_GIFTS_URL, invite: INVITE_URL };

/** data-link="bot" → a real href, so links work without script. */
export function fillLinks(html) {
  return html.replace(/data-link="(bot|app|channel|gift|bulk|mygifts|invite)"/g, (_, k) => `href="${LINKS[k]}" ${ext}`);
}

const esc = (s) => String(s).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");

/**
 * The SEO tags every page shares: canonical, hreflang, Open Graph and Twitter.
 * `path` is the page's path under the site ("" for home, "guides/x/" for a guide).
 */
export function seoTags({ path, lang = "en", title, description, image = "og/home.png", type = "website", langs = ["en"] }) {
  const at = (l) => `${SITE_URL}${l === "en" ? "" : `${l}/`}${path}`;
  const url = at(lang);
  const img = SITE_URL + image;
  // Each language version names all the others, plus x-default (English). Ready for /uz/ and /ru/ guides.
  const alternates = langs.map((l) => `<link rel="alternate" hreflang="${l}" href="${at(l)}" />`).join("\n    ");
  return `<link rel="canonical" href="${url}" />
    ${alternates}
    <link rel="alternate" hreflang="x-default" href="${at("en")}" />
    <meta property="og:site_name" content="${SITE_NAME}" />
    <meta property="og:type" content="${type}" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${img}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:locale" content="${{ en: "en_US", uz: "uz_UZ", ru: "ru_RU" }[lang] ?? "en_US"}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(title)}" />
    <meta name="twitter:description" content="${esc(description)}" />
    <meta name="twitter:image" content="${img}" />`;
}

/** A BreadcrumbList for JSON-LD: [["Home", ""], ["Guides", "guides/"], …]. */
export function breadcrumbs(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: SITE_URL + path,
    })),
  };
}

export const jsonLd = (obj) =>
  `<script type="application/ld+json">${JSON.stringify(obj).replaceAll("<", "\\u003c")}</script>`;
