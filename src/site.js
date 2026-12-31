import { SOCIAL, liveSocial, socialIcon } from "./social.js";
// Everything the pages share, as plain data and HTML strings. The build (vite.config.js) uses it to put the
// header, footer and meta tags into every page's HTML, so search engines and AI crawlers see them
// without running any script.

/** Where the site lives. Change it once when the site moves to its own domain. */
export const SITE_URL = "https://b0071.github.io/atomic-words-site-v2/";
export const BASE = new URL(SITE_URL).pathname; // "/atomic-words-site-v2/"
export const SITE_NAME = "Atomic Words";

// Every button that opens the bot from this site carries the landing tag, so the admin page can
// count where people came from (the app reads src_landing in src/db/origins.ts).
export const BOT_URL = "https://t.me/atomic_words_bot?start=src_landing";
export const APP_URL = "https://t.me/atomic_words_bot?startapp=src_landing";
export const CHANNEL_URL = SOCIAL.find((s) => s.id === "tips").href;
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

/** The site's languages. English is the default and lives at the root; the others under /ru/ and /uz/. */
export const LANGS = ["en", "ru", "uz"];
export const LANG_NAMES = { en: "English", ru: "Русский", uz: "Oʻzbekcha" };
const LANG_SHORT = { en: "EN", ru: "RU", uz: "UZ" };
/** "" for English, "ru/" or "uz/" for the others. */
export const prefix = (lang) => (lang === "en" ? "" : `${lang}/`);

/** The words the header and footer use, per language. Uzbek is in Latin script, like the app. */
const UI = {
  en: {
    nav: ["Home", "Features", "Guides", "Gift cards", "Download", "Pricing", "What's new"],
    home: "Atomic Words home",
    openApp: "Open the Mini App",
    start: "Start free",
    menu: "Menu",
    demo: "Try the demo",
    demoShort: "Live demo",
    language: "Language",
    invite: "Invite friends",
    channel: "Tips channel",
    tagline: "Words you keep, one brick at a time. Lives in Telegram, on every screen you use.",
    product: "Product",
    learn: "Learn",
    open: "Open",
    howGifts: "How gifts work",
    oldSite: "Current site",
    tipsWeb: "Tips on the web",
    aboutUs: "About us",
    followUs: "Follow us",
    developers: "For developers",
    oneApp: "One app, not ten",
    faq: "Questions (FAQ)",
    bot: "Telegram bot",
    app: "Mini App",
    note: "Prototype v2 · app screens are from the real Mini App with sample words",
    privacy: "Anonymous visit statistics only: no cookies, no personal data.",
  },
  ru: {
    nav: ["Главная", "Возможности", "Статьи", "Подарки", "Скачать", "Цены", "Что нового"],
    home: "Atomic Words, главная",
    openApp: "Открыть Mini App",
    start: "Начать бесплатно",
    menu: "Меню",
    demo: "Попробовать демо",
    demoShort: "Демо",
    language: "Язык",
    invite: "Пригласить друзей",
    channel: "Канал с советами",
    tagline: "Слова, которые остаются с вами, кирпичик за кирпичиком. Живёт в Telegram, на любом вашем экране.",
    product: "Продукт",
    learn: "Учиться",
    open: "Открыть",
    howGifts: "Как работают подарки",
    oldSite: "Текущий сайт",
    tipsWeb: "Советы на сайте",
    aboutUs: "О нас",
    followUs: "Мы в соцсетях",
    developers: "Разработчикам",
    oneApp: "Одно приложение вместо десяти",
    faq: "Вопросы и ответы",
    bot: "Бот в Telegram",
    app: "Mini App",
    note: "Прототип v2 · экраны взяты из настоящего Mini App с примерами слов",
    privacy: "Только анонимная статистика посещений: без cookie и личных данных.",
  },
  uz: {
    nav: ["Bosh sahifa", "Imkoniyatlar", "Maqolalar", "Sovgʻalar", "Yuklab olish", "Narxlar", "Yangiliklar"],
    home: "Atomic Words, bosh sahifa",
    openApp: "Mini Appʼni ochish",
    start: "Bepul boshlash",
    menu: "Menyu",
    demo: "Demoni sinash",
    demoShort: "Demo",
    language: "Til",
    invite: "Doʻstlarni taklif qilish",
    channel: "Maslahatlar kanali",
    tagline: "Siz bilan qoladigan soʻzlar, gʻishtma-gʻisht. Telegramʼda, siz ishlatadigan har bir ekranda.",
    product: "Mahsulot",
    learn: "Oʻrganish",
    open: "Ochish",
    howGifts: "Sovgʻalar qanday ishlaydi",
    oldSite: "Hozirgi sayt",
    tipsWeb: "Saytdagi maslahatlar",
    aboutUs: "Biz haqimizda",
    followUs: "Bizni kuzating",
    developers: "Dasturchilar uchun",
    oneApp: "Oʻnta emas, bitta ilova",
    faq: "Savol-javoblar",
    bot: "Telegram bot",
    app: "Mini App",
    note: "Prototip v2 · ekranlar haqiqiy Mini Appʼdan, namunaviy soʻzlar bilan",
    privacy: "Faqat anonim tashrif statistikasi: cookie fayllarsiz, shaxsiy maʼlumotlarsiz.",
  },
};
export const ui = (lang) => UI[lang] ?? UI.en;

const NAV = [
  ["home", ""],
  ["features", "features/"],
  ["pricing", "pricing/", 5],
  ["guides", "guides/"],
  ["gift", "gift/"],
  ["download", "download/"],
  ["whats-new", "whats-new/", 6],
];

const ext = 'target="_blank" rel="noopener"';
const logo = `<img src="${BASE}logo.svg" alt="" width="34" height="18">`;
const globe =
  '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/></svg>';

/**
 * The language switcher: links to this same page in each language it exists in.
 * `path` is the page's English path ("" for home, "guides/x/" for a guide).
 * Choosing one is remembered (src/layout.js), and the head script sends a returning visitor there.
 */
function langLinks(lang, path, langs) {
  return LANGS.filter((l) => langs.includes(l))
    .map(
      (l) =>
        `<a href="${BASE}${prefix(l)}${path}" hreflang="${l}" lang="${l}" data-set-lang="${l}"${l === lang ? ' aria-current="true"' : ""}>${LANG_NAMES[l]}</a>`,
    )
    .join("");
}

export function header(page, lang = "en", path = "", langs = ["en"]) {
  const t = ui(lang);
  const links = NAV.map(
    ([key, p, label], i) =>
      `<a href="${BASE}${prefix(lang)}${p}"${key === page ? ' aria-current="page"' : ""}>${t.nav[label ?? (i > 1 ? i - 1 : i)]}</a>`,
  ).join("");
  const switcher =
    langs.length > 1
      ? `<details class="lang-menu">
          <summary aria-label="${t.language}: ${LANG_NAMES[lang]}">${globe}<span>${LANG_SHORT[lang]}</span></summary>
          <div class="lang-list">${langLinks(lang, path, langs)}</div>
        </details>`
      : "";
  return `<header class="site-header">
    <div class="wrap header-row">
      <a class="brand" href="${BASE}${prefix(lang)}" aria-label="${t.home}">${logo}<span>Atomic Words</span></a>
      <nav class="header-nav" aria-label="${t.menu}">${links}</nav>
      <div class="header-actions">
        ${switcher}
        <a class="btn btn-ghost header-demo" href="${BASE}${prefix(lang)}demo/" data-track="demo-header">${t.demoShort}</a>
        <a class="btn btn-primary" href="${BOT_URL}" ${ext}>${t.start}</a>
        <button class="menu-btn" type="button" aria-expanded="false" aria-controls="phone-menu" aria-label="${t.menu}">
          <span></span><span></span>
        </button>
      </div>
    </div>
    <nav class="phone-menu" id="phone-menu" aria-label="${t.menu}" hidden>
      ${links}
      <a href="${BASE}${prefix(lang)}demo/" data-track="demo-menu">${t.demo}</a>
      <a href="${BASE}${prefix(lang)}invite/">${t.invite}</a>
      <a href="${CHANNEL_URL}" ${ext}>${t.channel}</a>
      ${langs.length > 1 ? `<div class="phone-langs" aria-label="${t.language}">${langLinks(lang, path, langs)}</div>` : ""}
    </nav>
  </header>`;
}

export function footer(lang = "en") {
  const t = ui(lang);
  const at = (p) => `${BASE}${prefix(lang)}${p}`;
  const col = (title, items) =>
    `<div><h2 class="footer-title">${title}</h2>${items
      .map(([label, href, outside]) => `<a href="${href}"${outside ? ` ${ext}` : ""}>${label}</a>`)
      .join("")}</div>`;
  return `<footer class="site-footer">
    <div class="wrap footer-grid">
      <div class="footer-brand">
        <a class="brand" href="${at("")}">${logo}<span>Atomic Words</span></a>
        <p>${t.tagline}</p>
        <div class="socials">${liveSocial()
          .map((s) => `<a href="${s.href}" ${ext} aria-label="${s.name[lang]}" title="${s.name[lang]}">${socialIcon(s.id)}</a>`)
          .join("")}</div>
      </div>
      ${col(t.product, [
        [t.nav[1], at("features/")],
        [t.nav[4], at("download/")],
        [t.nav[5], at("pricing/")],
        [t.nav[6], at("whats-new/")],
        [t.oneApp, at("one-app/")],
        [t.faq, at("faq/")],
        [t.nav[3], at("gift/")],
        [t.howGifts, at("gift/learn/")],
        [t.invite, at("invite/")],
        [t.oldSite, OLD_SITE_URL, true],
      ])}
      ${col(t.learn, [
        [t.nav[2], at("guides/")],
        [t.channel, CHANNEL_URL, true],
        [t.tipsWeb, `${OLD_SITE_URL}tips/`, true],
      ])}
      ${col("Atomic Words", [
        [t.aboutUs, at("about/")],
        [t.followUs, at("follow/")],
        [t.developers, at("developers/")],
      ])}
      ${col(t.open, [
        [t.bot, BOT_URL, true],
        [t.app, APP_URL, true],
      ])}
    </div>
    <div class="wrap footer-base">
      <span>© 2026 Atomic Words</span>
      <span>${t.note}</span>
      <span class="footer-privacy">${t.privacy}</span>
    </div>
  </footer>`;
}

/**
 * Runs first in <head>: a visitor who picked Russian or Uzbek before and lands on an English page
 * is sent to the same page in their language. Only from English, the default, so a link to a
 * /ru/ or /uz/ page always opens as sent. Crawlers keep nothing between visits, so they see every page.
 */
export const LANG_REDIRECT = `<script>document.documentElement.classList.add("js");(function(){try{var c=localStorage.getItem("aw-lang");if(!c||c==="en"||document.documentElement.lang!=="en")return;var a=document.querySelector('link[rel="alternate"][hreflang="'+c+'"]');if(a)location.replace(new URL(a.href).pathname+location.search+location.hash)}catch(e){}})()</script>`;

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
const LOCALE = { en: "en_US", uz: "uz_UZ", ru: "ru_RU" };

export function seoTags({ path, lang = "en", title, description, image = "og/home.png", type = "website", langs = ["en"] }) {
  const at = (l) => `${SITE_URL}${l === "en" ? "" : `${l}/`}${path}`;
  const url = at(lang);
  const img = SITE_URL + image;
  // Each language version names all the others, plus x-default (English).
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
    <meta property="og:locale" content="${LOCALE[lang] ?? "en_US"}" />${langs
      .filter((l) => l !== lang)
      .map((l) => `\n    <meta property="og:locale:alternate" content="${LOCALE[l]}" />`)
      .join("")}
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
