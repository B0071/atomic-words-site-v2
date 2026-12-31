// Builds the Guides section from content/guides/<lang>/*.md:
//   guides/index.html             the hub: title, one-line intro, a grid of cards
//   guides/<slug>/index.html      one page per guide
//   <lang>/guides/...             the same for other languages (uz, ru) once their files exist
//   public/sitemap.xml            every page, with hreflang alternates
//   public/llms.txt               a plain summary of Atomic Words and links to every page, for AI assistants
// Runs before every build and dev start (see package.json). The generated pages are not committed.
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { marked } from "marked";
import { APP_URL, BOT_URL, LANGS as SITE_LANGS, SITE_NAME, SITE_URL, breadcrumbs, jsonLd } from "../src/site.js";
import { languagesOf, readGuides, scheduledGuides, today } from "./guides-data.mjs";

const ROOT = join(import.meta.dirname, "..");
const LANG_NAMES = { en: "English", uz: "Oʻzbekcha", ru: "Русский" };
const UI = {
  en: {
    hubTitle: "Guides",
    hubH1: 'Learn vocabulary that <span class="mark" data-mark="highlight" data-hl="yellow">stays</span>.',
    hubIntro: "Short, practical guides on learning words and keeping them, written by the team behind Atomic Words.",
    hubSeo: "Vocabulary Guides: Learn Words That Stick · Atomic Words",
    hubDescription:
      "Practical guides on learning English vocabulary: spaced repetition, collocations, word families, learning from YouTube, daily habits and choosing an app.",
    read: "Read the guide",
    min: "min read",
    onPage: "On this page",
    faq: "Questions people ask",
    related: "Keep reading",
    all: "All guides",
    home: "Home",
    tryTitle: "Try it on your next new word",
    tryText: "Atomic Words keeps every word with its sentence and brings it back before you forget. Free, inside Telegram.",
    tryBtn: "Start free in Telegram",
    ctaH: 'Lay your <span class="mark" data-mark="circle">first brick</span> today.',
    ctaP: "Save your first word. It takes about a minute.",
    updated: "Updated",
    openApp: "Open the Mini App",
    tryDemo: "Try it first, no sign-in",
    tryHref: "/#try",
  },
  ru: {
    hubTitle: "Статьи",
    hubH1: 'Учите слова, которые <span class="mark" data-mark="highlight" data-hl="yellow">остаются</span>.',
    hubIntro: "Короткие практичные статьи о том, как учить английские слова и не забывать их. Пишет команда Atomic Words.",
    hubSeo: "Как учить английские слова: статьи и советы",
    hubDescription:
      "Практичные статьи об английской лексике: интервальное повторение, коллокации, семьи слов, слова из YouTube, ежедневная привычка и выбор приложения.",
    read: "Читать статью",
    min: "мин чтения",
    onPage: "В этой статье",
    faq: "Частые вопросы",
    related: "Читайте также",
    all: "Все статьи",
    home: "Главная",
    tryTitle: "Попробуйте на следующем новом слове",
    tryText: "Atomic Words хранит каждое слово вместе с предложением и напоминает о нём до того, как вы его забудете. Бесплатно, прямо в Telegram.",
    tryBtn: "Начать бесплатно в Telegram",
    ctaH: 'Положите <span class="mark" data-mark="circle">первый кирпичик</span> сегодня.',
    ctaP: "Сохраните первое слово. Это займёт около минуты.",
    updated: "Обновлено",
    openApp: "Открыть Mini App",
    tryDemo: "Сначала попробуйте, без входа",
    tryHref: "/ru/#try",
  },
  uz: {
    hubTitle: "Maqolalar",
    hubH1: 'Esda <span class="mark" data-mark="highlight" data-hl="yellow">qoladigan</span> soʻzlarni oʻrganing.',
    hubIntro: "Soʻz oʻrganish va ularni unutmaslik haqida qisqa, amaliy maqolalar. Atomic Words jamoasi yozgan.",
    hubSeo: "Ingliz tilida soʻz yodlash: maqolalar va maslahatlar",
    hubDescription:
      "Ingliz tili lugʻati boʻyicha amaliy maqolalar: oraliqli takrorlash, kollokatsiyalar, soʻz oilalari, YouTube orqali oʻrganish va kundalik odat.",
    read: "Maqolani oʻqish",
    min: "daqiqada oʻqiladi",
    onPage: "Ushbu maqolada",
    faq: "Koʻp beriladigan savollar",
    related: "Yana oʻqing",
    all: "Barcha maqolalar",
    home: "Bosh sahifa",
    tryTitle: "Keyingi yangi soʻzingizda sinab koʻring",
    tryText: "Atomic Words har bir soʻzni u uchragan gap bilan saqlaydi va siz unutishingizdan oldin qaytaradi. Bepul, Telegram ichida.",
    tryBtn: "Telegramʼda bepul boshlash",
    ctaH: 'Bugun <span class="mark" data-mark="circle">birinchi gʻishtni</span> qoʻying.',
    ctaP: "Birinchi soʻzingizni saqlang. Bu taxminan bir daqiqa oladi.",
    updated: "Yangilangan",
    openApp: "Mini Appʼni ochish",
    tryDemo: "Avval sinab koʻring, kirishsiz",
    tryHref: "/uz/#try",
  },
};

const esc = (s) =>
  String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const prefix = (lang) => (lang === "en" ? "" : `${lang}/`);
const hubPath = (lang) => `${prefix(lang)}guides/`;
const guidePath = (g) => `${hubPath(g.lang)}${g.slug}/`;
const coverSrc = (g) => `/guides/covers/${g.cover}.svg`;
const dateText = (d, lang) =>
  new Date(`${d}T12:00:00Z`).toLocaleDateString(lang === "uz" ? "uz-Latn" : lang, { day: "numeric", month: "long", year: "numeric" });

/** Headings get ids so the "On this page" list can link to them; tables get a scroll box for phones. */
function renderBody(md) {
  const toc = [];
  const renderer = new marked.Renderer();
  renderer.heading = function ({ tokens, depth }) {
    const text = this.parser.parseInline(tokens);
    const plain = text.replace(/<[^>]+>/g, "");
    const id = plain.toLowerCase().replace(/&[a-z]+;/g, "").replace(/[^a-z0-9а-яёʻ]+/gi, "-").replace(/^-|-$/g, "");
    if (depth === 2) toc.push({ id, text: plain });
    return `<h${depth} id="${id}">${text}</h${depth}>\n`;
  };
  const table = renderer.table.bind(renderer);
  renderer.table = (t) => `<div class="table-scroll">${table(t)}</div>`;
  renderer.link = function ({ href, title, tokens }) {
    const text = this.parser.parseInline(tokens);
    const outside = /^https?:/.test(href);
    return `<a href="${esc(href)}"${title ? ` title="${esc(title)}"` : ""}${outside ? ' target="_blank" rel="noopener"' : ""}>${text}</a>`;
  };
  return { html: marked.parse(md, { renderer }), toc };
}

function page({ lang, path, title, description, og, ogType = "website", langs, page = "guides", head = "", body, plain = false }) {
  return `<!doctype html>
<html lang="${lang}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}" />
    <link rel="icon" href="/logo.svg" type="image/svg+xml" />
    <meta name="theme-color" content="#2481cc" />
    ${head}
    <link rel="preload" href="/fonts/inter-${lang === "ru" ? "cyrillic" : "latin"}.woff2" as="font" type="font/woff2" crossorigin />
  </head>
  <body${plain ? ' class="plain"' : ""} data-page="${page}" data-path="${path}" data-og="${og}" data-og-type="${ogType}" data-lang="${lang}" data-langs="${langs.join(",")}">
    <div data-header></div>

    <main>
${body}
    </main>

    <div data-footer></div>
    <script type="module" src="/src/layout.js"></script>
  </body>
</html>
`;
}

function card(g, t, { big = false } = {}) {
  return `        <a class="guide-card${big ? " guide-card-big" : ""} reveal" href="/${guidePath(g)}">
          <div class="guide-cover"><img src="${coverSrc(g)}" alt="" width="1200" height="630" loading="${big ? "eager" : "lazy"}" /></div>
          <div class="guide-card-text">
            <span class="guide-meta">${g.minutes} ${t.min}</span>
            <h2>${esc(g.title)}</h2>
            <p>${esc(g.lead)}</p>
          </div>
        </a>`;
}

function ctaBand(t, { plain = false } = {}) {
  // Guide articles stay plain: the heading keeps its words but loses the pencil mark.
  const heading = plain ? t.ctaH.replace(/<[^>]+>/g, "") : t.ctaH;
  return `      <section class="section">
        <div class="wrap">
          <div class="cta center">
            <h2>${heading}</h2>
            <p class="lead">${t.ctaP}</p>
            <div class="btn-row">
              <a class="btn btn-primary btn-lg" data-link="bot">${t.tryBtn}</a>
              <a class="btn btn-ghost btn-lg" href="${t.tryHref}">${t.tryDemo}</a>
            </div>
          </div>
        </div>
      </section>`;
}

function hub(guides, lang) {
  const t = UI[lang] ?? UI.en;
  const path = hubPath(lang);
  // The two lead guides sit side by side at the top; the rest fill a three-column grid.
  const lead = guides.slice(0, 2);
  const rest = guides.slice(2);
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: t.hubSeo,
      description: t.hubDescription,
      url: SITE_URL + path,
      inLanguage: lang,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: guides.map((g, i) => ({ "@type": "ListItem", position: i + 1, url: SITE_URL + guidePath(g), name: g.title })),
      },
    },
    breadcrumbs([
      [t.home, prefix(lang)],
      [t.hubTitle, path],
    ]),
  ];
  return page({
    lang,
    path,
    title: t.hubSeo,
    description: t.hubDescription,
    og: "og/guides.png",
    langs: readdirSync(join(ROOT, "content/guides")),
    head: ld.map(jsonLd).join("\n    "),
    body: `      <section class="page-hero guides-hero">
        <div class="wrap center">
          <span class="eyebrow">${t.hubTitle}</span>
          <h1>${t.hubH1}</h1>
          <p class="lead">${t.hubIntro}</p>
        </div>
      </section>

      <section class="section guides-list" aria-label="${t.all}">
        <div class="wrap">
          <div class="guide-lead">
${lead.map((g) => card(g, t, { big: true })).join("\n")}
          </div>
          <div class="guide-grid">
${rest.map((g) => card(g, t)).join("\n")}
          </div>
        </div>
      </section>

${ctaBand(t)}`,
  });
}

function guide(g, all) {
  const t = UI[g.lang] ?? UI.en;
  const path = guidePath(g);
  const { html, toc } = renderBody(g.body);
  const faqHtml = g.faq.length
    ? `<section class="guide-faq" aria-labelledby="faq">
              <h2 id="faq">${t.faq}</h2>
${g.faq
  .map(
    (f) => `              <details>
                <summary><h3>${esc(f.q)}</h3></summary>
                ${marked.parse(f.a)}
              </details>`,
  )
  .join("\n")}
            </section>`
    : "";
  if (g.faq.length) toc.push({ id: "faq", text: t.faq });
  const related = g.related.map((s) => all.find((x) => x.slug === s));
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: g.title,
      description: g.description,
      image: `${SITE_URL}og/guide-${g.slug}.png`,
      datePublished: g.date,
      dateModified: g.updated || g.date,
      inLanguage: g.lang,
      mainEntityOfPage: SITE_URL + path,
      author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL, logo: { "@type": "ImageObject", url: `${SITE_URL}icon-512.png` } },
      about: { "@type": "SoftwareApplication", name: SITE_NAME, url: SITE_URL },
    },
    g.faq.length && {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: g.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*?/g, "") },
      })),
    },
    breadcrumbs([
      [t.home, prefix(g.lang)],
      [t.hubTitle, hubPath(g.lang)],
      [g.title, path],
    ]),
  ].filter(Boolean);

  return page({
    lang: g.lang,
    path,
    title: g.seo,
    description: g.description,
    og: `og/guide-${g.slug}.png`,
    ogType: "article",
    plain: true, // article pages stay plain white, no notebook grid
    langs: languagesOf(g.slug),
    head: [
      `<meta property="article:published_time" content="${g.date}" />`,
      `<meta property="article:modified_time" content="${g.updated || g.date}" />`,
      ...ld.map(jsonLd),
    ].join("\n    "),
    body: `      <article class="guide">
        <header class="guide-head">
          <div class="wrap guide-head-wrap">
            <nav class="crumbs" aria-label="Breadcrumb">
              <a href="/${prefix(g.lang)}">${t.home}</a><span aria-hidden="true">/</span><a href="/${hubPath(g.lang)}">${t.hubTitle}</a>
            </nav>
            <h1>${esc(g.title)}</h1>
            <p class="guide-byline">${t.updated} <time datetime="${g.updated || g.date}">${dateText(g.updated || g.date, g.lang)}</time> · ${g.minutes} ${t.min}</p>
          </div>
        </header>
        <div class="wrap guide-cover-wrap">
          <div class="guide-cover guide-cover-hero"><img src="${coverSrc(g)}" alt="" width="1200" height="630" /></div>
        </div>
        <div class="wrap guide-layout">
          <div class="guide-main">
            <div class="prose">
${html}
            </div>
            ${faqHtml}
          </div>
          <aside class="guide-aside">
            <div class="aside-inner">
            <nav class="toc" aria-label="${t.onPage}">
              <p class="toc-title">${t.onPage}</p>
              ${toc.map((h) => `<a href="#${h.id}">${h.text}</a>`).join("\n              ")}
            </nav>
            <div class="try-card">
              <img src="/logo.svg" alt="" width="40" height="21" />
              <p class="try-title">${t.tryTitle}</p>
              <p>${t.tryText}</p>
              <a class="btn btn-primary" data-link="bot">${t.tryBtn}</a>
            </div>
            </div>
          </aside>
        </div>
      </article>

      <section class="section section-soft related" aria-labelledby="related">
        <div class="wrap">
          <div class="related-head">
            <h2 id="related">${t.related}</h2>
            <a class="more-link" href="/${hubPath(g.lang)}">${t.all} →</a>
          </div>
          <div class="guide-grid">
${related.map((r) => card(r, t)).join("\n")}
          </div>
        </div>
      </section>

${ctaBand(t, { plain: true })}`,
  });
}

function sitemap(entries) {
  const urls = entries
    .map(
      ({ path, lastmod, alternates }) => `  <url>
    <loc>${SITE_URL}${path}</loc>
    <lastmod>${lastmod}</lastmod>${alternates
      .map((a) => `\n    <xhtml:link rel="alternate" hreflang="${a.lang}" href="${SITE_URL}${a.path}" />`)
      .join("")}
  </url>`,
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;
}

function llms(guides) {
  const en = guides.filter((g) => g.lang === "en");
  return `# Atomic Words

> Atomic Words is a vocabulary-learning app that runs inside Telegram, as a bot and a Mini App, on phones, tablets and computers. Learners save words together with the sentence they found them in, review them with spaced repetition, practise them in more than ten ways and read short texts at their level. It's free to start; Premium adds reminders and full statistics.

Key facts:

- Open it: the Telegram bot ${BOT_URL} or the Mini App ${APP_URL}. Nothing to install beyond Telegram.
- Study languages: English, Russian, Korean and Arabic.
- Interface languages: English, Uzbek (Latin and Cyrillic), Russian, German and Korean.
- Main parts: Home (today's reviews), Words (your own dictionary, with sentences, tags and sets), Study (more than ten practice modes, from flashcards to writing your own sentence), Explore (graded texts A1–C2 and a YouTube Listener), Chats (helpers for translation, collocations and grammar).
- Also: spaced repetition with Again / Hard / Good / Easy, streaks and streak freezes, badges, statistics, Teacher mode for classes and homework, import from lists or Anki, dark mode.
- Referrals: invite friends with your own link from the bot. With today's settings you get 3 days of Premium when a friend joins, 7 more when they keep learning and 30 more if they subscribe (up to 40 per friend); the friend gets 3 days. Rewards are set by the team and can change.
- Gifts: Premium can be given as a gift for 1, 3 or 12 months. The buyer pays in the bot and sends a Telegram link or a code; nothing renews on its own. Teachers and schools can ask for gift codes in bulk.
- Best for: learners who already use Telegram and want to keep the words they meet in their own reading, watching and work.

## Pages

- [Home](${SITE_URL}): what Atomic Words is, in one page
- [Features](${SITE_URL}features/): every part of the app
- [Download](${SITE_URL}download/): how to open it in Telegram, on any device
- [Buy a gift card](${SITE_URL}gift/): choose a card (Standard, Birthday, New Year, Navruz, Teacher's Day, Graduation), 1, 3 or 12 months of Premium, and who it's for; payment happens in the Telegram Mini App
- [Invite friends](${SITE_URL}invite/): share your invite link from the bot; you earn bonus Premium days as a friend joins, keeps learning and subscribes, and the friend gets Premium days too
- [How gift cards work](${SITE_URL}gift/learn/): who it suits, how a gift is sent and redeemed, bulk codes for teachers and schools, FAQ
- [Guides](${SITE_URL}guides/): practical guides on learning vocabulary

## Guides

${en.map((g) => `- [${g.title}](${SITE_URL}${guidePath(g)}): ${g.description}`).join("\n")}

## Contact

- Telegram channel with daily tips: https://t.me/atomicwordstips
`;
}

function main() {
  const langs = readdirSync(join(ROOT, "content/guides"));
  // The hand-written pages, in each language they exist in. Every version lists all of them, plus x-default.
  const PAGES = ["", "features/", "pricing/", "download/", "gift/", "gift/learn/", "invite/", "about/", "follow/", "developers/", "one-app/", "faq/", "demo/", "whats-new/"];
  const entries = [];
  for (const path of PAGES) {
    const have = SITE_LANGS.filter((l) => existsSync(join(ROOT, prefix(l), path, "index.html")));
    const alternates = have.length > 1 ? [...have.map((l) => ({ lang: l, path: prefix(l) + path })), { lang: "x-default", path }] : [];
    for (const l of have) entries.push({ path: prefix(l) + path, lastmod: "2026-12-25", alternates });
  }
  const everything = [];
  for (const lang of langs) {
    const guides = readGuides(lang);
    everything.push(...guides);
    const outHub = join(ROOT, hubPath(lang));
    rmSync(outHub, { recursive: true, force: true });
    mkdirSync(outHub, { recursive: true });
    writeFileSync(join(outHub, "index.html"), hub(guides, lang));
    const newest = guides.map((g) => g.updated || g.date).sort().at(-1);
    entries.push({
      path: hubPath(lang),
      lastmod: newest,
      alternates: [...langs.map((l) => ({ lang: l, path: hubPath(l) })), { lang: "x-default", path: hubPath("en") }],
    });
    for (const g of guides) {
      mkdirSync(join(ROOT, guidePath(g)), { recursive: true });
      writeFileSync(join(ROOT, guidePath(g), "index.html"), guide(g, guides));
      const alts = languagesOf(g.slug);
      entries.push({
        path: guidePath(g),
        lastmod: g.updated || g.date,
        alternates:
          alts.length > 1
            ? [...alts.map((l) => ({ lang: l, path: guidePath({ ...g, lang: l }) })), { lang: "x-default", path: guidePath({ ...g, lang: "en" }) }]
            : [],
      });
    }
    const waiting = scheduledGuides(lang);
    console.log(`${lang}: ${guides.length} guides live, ${waiting.length} scheduled${waiting[0] ? ` (next: ${waiting[0].slug} on ${waiting[0].date})` : ""}`);
  }
  writeFileSync(join(ROOT, "public/sitemap.xml"), sitemap(entries));
  writeFileSync(join(ROOT, "public/llms.txt"), llms(everything));
  console.log(`sitemap.xml: ${entries.length} pages`);
}

main();
export { LANG_NAMES };
