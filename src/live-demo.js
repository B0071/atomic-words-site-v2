// The live demo: /demo (each language) and the home page's demo spot.
// While DEMO_URL (src/config.js) is empty, /demo shows the small phone demo from the home page, and the
// home page keeps it. Once it's set, /demo opens the real Mini App's demo build full screen (on phones its
// mobile layout, since the app follows the screen width), and the home page shows a preview that leads there.
import { DEMO_URL } from "./config.js";

const BOT = "https://t.me/atomic_words_bot?start=src_landing";
const ext = 'target="_blank" rel="noopener"';

const T = {
  en: {
    tryLive: "Try the live demo",
    hero: "Try the live demo",
    bar: "Live demo · a sample account, nothing is saved",
    newTab: "Open in a new tab",
    start: "Start free",
    back: "Back to the site",
    frame: "Atomic Words live demo",
    eyebrow: "Live demo · no sign-in",
    h: 'The whole app, <span class="mark" data-mark="highlight" data-hl="yellow">live</span>.',
    lead: "Open Atomic Words as if it were your own account: words, reviews, practice and statistics, with sample data. Every button works, and nothing is saved.",
    shot: "Atomic Words on a computer: Home with today's review, a streak and a flashcard of the day",
  },
  ru: {
    tryLive: "Попробовать демо",
    hero: "Открыть живое демо",
    bar: "Живое демо · пример аккаунта, ничего не сохраняется",
    newTab: "Открыть в новой вкладке",
    start: "Начать бесплатно",
    back: "Вернуться на сайт",
    frame: "Живое демо Atomic Words",
    eyebrow: "Живое демо · без входа",
    h: 'Всё приложение <span class="mark" data-mark="highlight" data-hl="yellow">вживую</span>.',
    lead: "Откройте Atomic Words, как будто это ваш аккаунт: слова, повторение, практика и статистика на примерах. Работает каждая кнопка, и ничего не сохраняется.",
    shot: "Atomic Words на компьютере: главная с повторением на сегодня, серией и карточкой дня",
  },
  uz: {
    tryLive: "Demoni sinash",
    hero: "Jonli demoni ochish",
    bar: "Jonli demo · namuna akkaunt, hech narsa saqlanmaydi",
    newTab: "Yangi tabda ochish",
    start: "Bepul boshlash",
    back: "Saytga qaytish",
    frame: "Atomic Words jonli demosi",
    eyebrow: "Jonli demo · kirishsiz",
    h: 'Butun ilova <span class="mark" data-mark="highlight" data-hl="yellow">jonli</span>.',
    lead: "Atomic Wordsʼni oʻz akkauntingizdek oching: soʻzlar, takrorlash, mashqlar va statistika namunalar bilan. Har bir tugma ishlaydi va hech narsa saqlanmaydi.",
    shot: "Atomic Words kompyuterda: bugungi takrorlash, ketma-ket kunlar va kun kartochkasi bilan Bosh sahifa",
  },
};

export const demoReady = () => !!DEMO_URL;
export const demoText = (lang) => T[lang] ?? T.en;

const at = (base, lang, p) => `${base}${lang === "en" ? "" : `${lang}/`}${p}`;
const demoSrc = (lang) => `${DEMO_URL}${DEMO_URL.includes("?") ? "&" : "?"}lang=${lang}`;

/** demo/: the live demo full screen, or (not ready yet) the phone demo taken from the home page. */
export function demoPageHtml(lang, base, homeHtml) {
  const t = demoText(lang);
  if (!DEMO_URL) {
    const phone = (homeHtml.match(/<section class="demo"[\s\S]*?<\/section>/)?.[0] ?? "").replace(
      /<h2 id="try-title">([\s\S]*?)<\/h2>/,
      '<h1 id="try-title">$1</h1>',
    );
    return `<div data-header></div>
    <main class="demo-page">
      ${phone}
    </main>
    <div data-footer></div>`;
  }
  return `<div class="live-demo">
      <header class="live-bar">
        <a class="live-back" href="${at(base, lang, "")}" aria-label="${t.back}"><img src="${base}logo.svg" alt="" width="30" height="16" /><span>Atomic Words</span></a>
        <h1 class="sr-only">${t.frame}</h1>
        <span class="live-note">${t.bar}</span>
        <a class="live-tab" href="${demoSrc(lang)}" ${ext} data-track="out-demo-tab">${t.newTab}</a>
        <a class="btn btn-primary live-start" href="${BOT}" ${ext} data-track="start-demo">${t.start}</a>
      </header>
      <iframe class="live-frame" src="${demoSrc(lang)}" title="${t.frame}" allow="clipboard-write; fullscreen; autoplay" loading="eager"></iframe>
    </div>`;
}

/** Home: once the live demo is ready, a preview of the web layout replaces the phone demo. */
export function homeDemo(html, lang, base) {
  if (!DEMO_URL) return html;
  const t = demoText(lang);
  const preview = `<section class="demo live-preview" id="try" data-section="try" aria-labelledby="try-title">
        <div class="wrap center">
          <span class="eyebrow">${t.eyebrow}</span>
          <h2 id="try-title">${t.h}</h2>
          <p class="lead">${t.lead}</p>
          <a class="live-shot" href="${at(base, lang, "demo/")}" data-track="try-preview">
            <img src="${base}screens/home-laptop.webp" alt="${t.shot}" width="2560" height="1600" loading="lazy" />
            <span class="live-play"><span aria-hidden="true">▶</span> ${t.tryLive}</span>
          </a>
          <div class="btn-row"><a class="btn btn-primary btn-lg" href="${at(base, lang, "demo/")}" data-track="try-demo">${t.tryLive}</a></div>
        </div>
      </section>`;
  return html
    .replace(/<section class="demo"[\s\S]*?<\/section>/, preview)
    .replace(/<a class="btn btn-ghost btn-lg" href="#try">[^<]*<span aria-hidden="true">↓<\/span><\/a>/, `<a class="btn btn-ghost btn-lg" href="${at(base, lang, "demo/")}">${t.hero} <span aria-hidden="true">→</span></a>`);
}
