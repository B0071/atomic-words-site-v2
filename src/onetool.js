import { flowHtml } from "./flow.js";
// "You don't need 10 tools. One is enough.": the home block and the one-app/ page.
// Put in at build time (vite.config.js: <div data-onetool></div> on home, <div data-onetool="page"></div>).
// Other products are named only in plain text, with nothing said about them: each tile is a job the
// learner does by hand, and each part of the phone is something Atomic Words really does today.
// The motion is in src/onetool-play.js.

const BOT = "https://t.me/atomic_words_bot?start=src_landing";
const ext = 'target="_blank" rel="noopener"';

// Each tile: [kind, part it goes to]. Kinds pick the paper style.
const TILES = [
  ["sticky y", 0],
  ["sticky b", 0],
  ["sticky g", 1],
  ["notebook", 1],
  ["sticky p", 2],
  ["sticky o", 3],
];

const T = {
  en: {
    eyebrow: "One app",
    h: 'You don\'t need 10 tools. <span class="mark" data-mark="highlight" data-hl="yellow">One is enough.</span>',
    lead: "A translator, a bot, Saved Messages, a notebook, flashcards and a review app. Atomic Words does each of these jobs in one place, inside Telegram.",
    tiles: [
      ["Translator app", "Look the word up"],
      ["A Telegram bot", "Send it the word"],
      ["Telegram Saved Messages", "Forward it there so it isn't lost"],
      ["Paper notebook", "Copy it out with the sentence"],
      ["Flashcard app", "Make a card for it"],
      ["Spaced-review app", "Plan when to go over it"],
    ],
    parts: [
      ["Translate and save", "Look a word up and keep it in seconds", "Translate words right in the app. To save one, send the bot a sentence with the word in [brackets] or in CAPS."],
      ["Your saved words", "AW Saved Messages and your Words list", "Plain words you send wait in AW Saved Messages for 48 hours. Everything you keep is in your Words list, with its sentence."],
      ["Word cards", "Every word with its sentence", "Each saved word becomes a card with its sentence and meaning, ready to practise."],
      ["Spaced review", "A few minutes a day", "A short daily review brings each word back just before you'd forget it. You never plan it yourself."],
      ["Your progress", "New, learning, learned", "See how many of your words are new, learning and learned, and keep your daily streak going."],
    ],
    phoneTitle: "Atomic Words",
    done: "All in one app, inside Telegram.",
    replay: "Play again",
    instead: "Instead of",
    inAw: "In Atomic Words",
    goes: "In Atomic Words:",
    more: "See how it all fits",
    cta: "Start free",
    ctaSmall: "Opens in Telegram",
  },
  ru: {
    eyebrow: "Одно приложение",
    h: 'Не нужно 10 инструментов. <span class="mark" data-mark="highlight" data-hl="yellow">Достаточно одного.</span>',
    lead: "Переводчик, бот, «Избранное», тетрадь, карточки и приложение для повторения. Atomic Words делает всё это в одном месте, прямо в Telegram.",
    tiles: [
      ["Приложение-переводчик", "Посмотреть перевод слова"],
      ["Бот в Telegram", "Отправить ему слово"],
      ["«Избранное» в Telegram", "Переслать туда, чтобы не потерять"],
      ["Бумажная тетрадь", "Переписать слово с предложением"],
      ["Приложение с карточками", "Сделать карточку"],
      ["Приложение для повторения", "Решить, когда повторять"],
    ],
    parts: [
      ["Перевести и сохранить", "Найти слово и сохранить за секунды", "Переводите слова прямо в приложении. Чтобы сохранить слово, отправьте боту предложение, где оно в [скобках] или ЗАГЛАВНЫМИ."],
      ["Ваши сохранённые слова", "«AW Избранное» и список «Слова»", "Отдельные слова, которые вы отправляете, ждут в «AW Избранное» 48 часов. Всё, что вы оставили, — в списке «Слова» вместе с предложением."],
      ["Карточки слов", "Каждое слово с предложением", "Каждое сохранённое слово становится карточкой с предложением и значением, готовой к практике."],
      ["Интервальное повторение", "Несколько минут в день", "Короткое ежедневное повторение возвращает каждое слово как раз перед тем, как вы бы его забыли. Планировать ничего не нужно."],
      ["Ваш прогресс", "Новые, на изучении, выученные", "Видно, сколько ваших слов новых, на изучении и выученных, и можно держать серию дней без пропусков."],
    ],
    phoneTitle: "Atomic Words",
    done: "Всё в одном приложении, прямо в Telegram.",
    replay: "Показать ещё раз",
    instead: "Вместо",
    inAw: "В Atomic Words",
    goes: "В Atomic Words:",
    more: "Как всё сходится",
    cta: "Начать бесплатно",
    ctaSmall: "Откроется в Telegram",
  },
  uz: {
    eyebrow: "Bitta ilova",
    h: '10 ta vosita kerak emas. <span class="mark" data-mark="highlight" data-hl="yellow">Bittasi yetarli.</span>',
    lead: "Tarjimon, bot, «Saqlangan xabarlar», daftar, kartochkalar va takrorlash ilovasi. Atomic Words bularning barchasini bir joyda, Telegram ichida bajaradi.",
    tiles: [
      ["Tarjimon ilovasi", "Soʻz tarjimasini qarash"],
      ["Telegram bot", "Unga soʻzni yuborish"],
      ["Telegram «Saqlangan xabarlar»", "Yoʻqolmasin deb u yerga yuborish"],
      ["Qogʻoz daftar", "Soʻzni gapi bilan koʻchirib yozish"],
      ["Kartochkalar ilovasi", "Unga kartochka yasash"],
      ["Takrorlash ilovasi", "Qachon takrorlashni rejalash"],
    ],
    parts: [
      ["Tarjima va saqlash", "Soʻzni topib, soniyalarda saqlash", "Soʻzlarni ilovaning oʻzida tarjima qiling. Saqlash uchun botga soʻz [qavs] ichida yoki KATTA harflarda yozilgan gapni yuboring."],
      ["Saqlangan soʻzlaringiz", "«AW Saqlangan xabarlar» va «Soʻzlar» roʻyxati", "Yuborgan alohida soʻzlaringiz «AW Saqlangan xabarlar»da 48 soat kutadi. Saqlab qolganlaringiz gapi bilan «Soʻzlar» roʻyxatida."],
      ["Soʻz kartochkalari", "Har bir soʻz gapi bilan", "Saqlangan har bir soʻz gapi va maʼnosi bilan mashqqa tayyor kartochkaga aylanadi."],
      ["Intervalli takrorlash", "Kuniga bir necha daqiqa", "Har kungi qisqa takrorlash har bir soʻzni unutishingizdan sal oldin qaytaradi. Oʻzingiz rejalashingiz shart emas."],
      ["Natijangiz", "Yangi, oʻrganilmoqda, oʻrganildi", "Soʻzlaringizdan nechtasi yangi, oʻrganilmoqda va oʻrganilganini koʻring va kunlik seriyangizni davom ettiring."],
    ],
    phoneTitle: "Atomic Words",
    done: "Hammasi bitta ilovada, Telegram ichida.",
    replay: "Yana koʻrsatish",
    instead: "Buning oʻrniga",
    inAw: "Atomic Wordsʼda",
    goes: "Atomic Wordsʼda:",
    more: "Hammasi qanday birlashadi",
    cta: "Bepul boshlash",
    ctaSmall: "Telegramʼda ochiladi",
  },
};

const ICONS = [
  '<path d="M4 5h8M8 3v2M5 9c1.5 3 4 5 7 6M11 5c-1 4-3.5 7-7 9"/><path d="M13 21l4-9 4 9M14.5 18h5"/>',
  '<path d="M6 3h12v18l-6-4-6 4z"/>',
  '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 10h8M8 14h5"/>',
  '<path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v4h-4"/>',
  '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
];
const svg = (p, s = 18) =>
  `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;

// The handwriting font has no ʻ ʼ: use ‘ ’ there, as elsewhere on the site.
const hand = (s) => s.replace(/ʻ/g, "‘").replace(/ʼ/g, "’");

const ROT = [-5, 3, -2, 4, -3, 2];

function stage(t) {
  const tile = ([kind, to], i) => {
    const [tool, job] = t.tiles[i];
    return `<div class="one-tile one-${kind.replace(" ", " one-")}" data-to="${to}" style="--i:${i};--r:${ROT[i]}deg">
              <span class="one-tool">${tool}</span>
              <span class="one-job">${hand(job)}</span>
              <span class="one-goes">${t.goes} <b>${t.parts[to][0]}</b></span>
            </div>`;
  };
  const left = TILES.slice(0, 3).map((x, i) => tile(x, i)).join("");
  const right = TILES.slice(3).map((x, i) => tile(x, i + 3)).join("");
  const rows = t.parts
    .map(([h, s], i) => `<li class="one-row" data-part="${i}" style="--i:${i}"><span class="one-ico">${svg(ICONS[i])}</span><span class="one-row-text"><b>${h}</b><small>${s}</small></span><span class="one-tick" aria-hidden="true">✓</span></li>`)
    .join("");
  return `<div class="one-stage" data-onetool-stage>
          <div class="one-col one-left">${left}</div>
          <div class="one-phone" role="img" aria-label="${t.done}">
            <div class="one-screen">
              <div class="one-bar"><span class="one-logo"></span>${t.phoneTitle}</div>
              <ul class="one-rows">${rows}</ul>
            </div>
          </div>
          <div class="one-col one-right">${right}</div>
        </div>
        <p class="one-done" aria-live="polite"><span>${t.done}</span> <button class="one-replay" type="button">↺ ${t.replay}</button></p>`;
}

const cta = (t, where) =>
  `<div class="btn-row center one-cta"><a class="btn btn-primary btn-lg" href="${BOT}" ${ext} data-track="start-${where}"><span>${t.cta}</span><small>${t.ctaSmall}</small></a></div>`;

export function onetoolHtml(lang, { page = false, base = "/" } = {}) {
  const t = T[lang] ?? T.en;
  const at = (p) => `${base}${lang === "en" ? "" : `${lang}/`}${p}`;
  if (!page)
    return `<section class="section one" data-section="one-app" aria-labelledby="one-title">
        <div class="wrap">
          <div class="section-head center">
            <span class="eyebrow">${t.eyebrow}</span>
            <h2 id="one-title">${t.h}</h2>
            <p class="lead">${t.lead}</p>
          </div>
          ${stage(t)}
          <p class="center one-more"><a class="more-link" href="${at("one-app/")}">${t.more} →</a></p>
          ${cta(t, "one-app")}
        </div>
      </section>`;
  const rows = t.tiles
    .map(([tool, job], i) => {
      const [h, , long] = t.parts[TILES[i][1]];
      return `<tr><th scope="row"><b>${tool}</b><span>${job}</span></th><td><b>${h}</b><span>${long}</span></td></tr>`;
    })
    .join("");
  const [ph, , plong] = t.parts[4];
  return `<section class="page-hero one one-page" data-section="one-app" aria-labelledby="one-title">
        <div class="wrap">
          <div class="center">
            <span class="eyebrow">${t.eyebrow}</span>
            <h1 id="one-title">${t.h}</h1>
            <p class="lead">${t.lead}</p>
          </div>
          ${stage(t)}
        </div>
      </section>
      ${flowHtml(lang)}
      <section class="section section-soft" data-section="map" aria-labelledby="map-title">
        <div class="wrap one-narrow">
          <h2 id="map-title" class="center">${t.done}</h2>
          <table class="one-map">
            <thead><tr><th scope="col">${t.instead}</th><th scope="col">${t.inAw}</th></tr></thead>
            <tbody>${rows}<tr class="one-plus"><th scope="row"><b>+</b></th><td><b>${ph}</b><span>${plong}</span></td></tr></tbody>
          </table>
        </div>
      </section>
      <section class="section" data-section="final">
        <div class="wrap">${cta(t, "final")}</div>
      </section>`;
}
