// Prices and the everyday comparisons on the pricing page and the home page's pricing block.
// Everything about price lives here: change a number once and every page follows at the next build.
// Prices are Bekhruz's (monthly only). The everyday prices are his own Tashkent figures; don't add
// others without checking with him.

export const PRICES = { free: 0, pro: 5_600, believer: 15_000 };

/** Everyday things in Tashkent, in so'm, used only for the comparisons below. */
export const EVERYDAY = { energyDrink: null, gum: [5_000, 6_000], gumma: 6_000, metro: 2_500, yandexPlus: 15_990 };
// energyDrink: one can, price still to come from Bekhruz; its line stays hidden while it is null.
// gum is a range (a pack of Orbit): Pro is worded "about the price of", only while it sits inside it.

/** Are payments open in the app yet? The app says "Payments open soon" until they are. */
export const PAYMENTS_OPEN = false;

const fmt = (lang, n) => new Intl.NumberFormat(lang === "en" ? "en-US" : "ru-RU").format(n).replace(/\s/g, "\u00a0");
export const som = (lang, n) => `${fmt(lang, n)}\u00a0${{ en: "so'm", ru: "сум", uz: "soʻm" }[lang]}`;

/** The comparisons, worked out from the numbers above so they stay true if a price changes. */
export function comparisons(lang) {
  const { pro, believer } = PRICES;
  const { energyDrink, gum, gumma, metro, yandexPlus } = EVERYDAY;
  const rides = Math.round(pro / metro);
  const third = Math.abs(pro - yandexPlus / 3) / (yandexPlus / 3) < 0.12;
  const s = (n) => som(lang, n);
  const out = [];
  if (pro >= gum[0] && pro <= gum[1])
    out.push({
      plan: "pro",
      short: { en: "About the price of a pack of gum", ru: "Примерно как пачка жвачки", uz: "Taxminan bir quti saqich narxida" }[lang],
      long: {
        en: `A pack of Orbit gum is about ${fmt(lang, gum[0])}–${s(gum[1])}. Pro is ${s(pro)} for 30 days.`,
        ru: `Пачка Orbit стоит около ${fmt(lang, gum[0])}–${s(gum[1])}. Pro — ${s(pro)} за 30 дней.`,
        uz: `Bir quti Orbit saqichi taxminan ${fmt(lang, gum[0])}–${s(gum[1])}. Pro esa 30 kunga ${s(pro)}.`,
      }[lang],
    });
  // Only while Pro costs about the same as one can or less (up to 10% more still reads "about").
  if (energyDrink && pro <= energyDrink * 1.1)
    out.push({
      plan: "pro",
      short: (pro < energyDrink * 0.9
        ? { en: "Less than one energy drink", ru: "Дешевле одной банки энергетика", uz: "Bitta energetik ichimlikdan arzon" }
        : { en: "About one energy drink", ru: "Примерно как одна банка энергетика", uz: "Taxminan bitta energetik ichimlik narxida" })[lang],
      long: {
        en: `One can of an energy drink (about ${s(energyDrink)}) wears off in a few hours. The same money gives you 30 days of learning that stays.`,
        ru: `Банка энергетика (около ${s(energyDrink)}) перестаёт действовать через несколько часов. Те же деньги — это 30 дней учёбы, которая остаётся с вами.`,
        uz: `Bir banka energetik ichimlik (taxminan ${s(energyDrink)}) bir necha soatda tugaydi. Shu pulga 30 kunlik, siz bilan qoladigan oʻrganish.`,
      }[lang],
    });
  if (pro < gumma)
    out.push({
      plan: "pro",
      short: { en: "Less than one gumma for 30 days", ru: "Меньше одной гуммы за 30 дней", uz: "30 kunga bitta gummadan ham arzon" }[lang],
      long: {
        en: `A gumma or a pirashka is about ${s(gumma)}. Pro is ${s(pro)} for 30 days.`,
        ru: `Гумма или пирашки стоят около ${s(gumma)}. Pro — ${s(pro)} за 30 дней.`,
        uz: `Bitta gumma yoki pirashki taxminan ${s(gumma)}. Pro esa 30 kunga ${s(pro)}.`,
      }[lang],
    });
  if (rides >= 1)
    out.push({
      plan: "pro",
      short: {
        en: `About ${rides === 2 ? "two" : rides} metro rides`,
        ru: `Примерно ${rides === 2 ? "две поездки" : `${rides} поездки`} на метро`,
        uz: `Taxminan ${rides === 2 ? "ikki marta" : `${rides} marta`} metroda yurish`,
      }[lang],
      long: {
        en: `One metro ride is ${s(metro)}. 30 days of Pro cost about ${rides === 2 ? "two" : rides}.`,
        ru: `Одна поездка на метро — ${s(metro)}. 30 дней Pro стоят примерно как ${rides === 2 ? "две" : rides}.`,
        uz: `Metroda bir marta yurish ${s(metro)}. 30 kunlik Pro taxminan ${rides === 2 ? "ikki" : rides} marta yurish narxida.`,
      }[lang],
    });
  if (third)
    out.push({
      plan: "pro",
      short: { en: "A third of a movie subscription", ru: "Треть подписки на кино", uz: "Kino obunasining uchdan biri" }[lang],
      long: {
        en: `Yandex Plus is ${s(yandexPlus)} a month. Pro is about a third of that.`,
        ru: `Яндекс Плюс — ${s(yandexPlus)} в месяц. Pro — примерно треть этой суммы.`,
        uz: `Yandex Plus oyiga ${s(yandexPlus)}. Pro uning taxminan uchdan bir qismi.`,
      }[lang],
    });
  if (believer < yandexPlus)
    out.push({
      plan: "believer",
      short: { en: "Less than a movie subscription", ru: "Дешевле подписки на кино", uz: "Kino obunasidan arzon" }[lang],
      long: {
        en: `Yandex Plus is ${s(yandexPlus)} a month. Believer is ${s(believer)}.`,
        ru: `Яндекс Плюс — ${s(yandexPlus)} в месяц. Believer — ${s(believer)}.`,
        uz: `Yandex Plus oyiga ${s(yandexPlus)}. Believer esa ${s(believer)}.`,
      }[lang],
    });
  return out;
}

const TEXT = {
  en: {
    eyebrow: "Pricing", perMonth: "for 30 days", forever: "forever",
    h2: 'Less than <span class="mark" data-mark="highlight" data-hl="yellow">one gumma</span> for 30 days.',
    lead: "The core app is free for good. Pro and Believer are paid 30 days at a time: no long plans, nothing to cancel.",
    plans: {
      free: { name: "Free", tag: "The whole core app", items: ["Saving words with their sentences", "Smart review, every day", "Your progress and streak", "Telegram, the Mini App and the browser extension"], cta: "Start free" },
      pro: { name: "Pro", tag: "For steady learners", items: ["Everything in Free", "Unlimited words and sentences", "Reminders, the morning agenda and the end-of-day report", "Full statistics: memory stages, retention and history", "Answers from a real person, usually within a day"], cta: "Get Pro" },
      believer: { name: "Believer", tag: "Pro, and you help build it", items: ["Everything in Pro", "Beta features before anyone else", "A Believer badge in the app", "A vote on what gets built next", "Your name on the supporters page, if you want"], cta: "Become a Believer" },
    },
    popular: "Recommended", soon: "Payments open soon. Nothing is charged yet.", monthly: "30 days at a time. Stop any time: nothing renews by itself.",
    compareTitle: "What it costs, in Tashkent terms",
  },
  ru: {
    eyebrow: "Цены", perMonth: "за 30 дней", forever: "навсегда",
    h2: 'Меньше <span class="mark" data-mark="highlight" data-hl="yellow">одной гуммы</span> за 30 дней.',
    lead: "Основное приложение бесплатно навсегда. Pro и Believer — по 30 дней: без длинных тарифов и без отмены.",
    plans: {
      free: { name: "Бесплатно", tag: "Всё основное приложение", items: ["Сохранение слов вместе с предложениями", "Умное повторение каждый день", "Прогресс и серия дней", "Telegram, Mini App и расширение для браузера"], cta: "Начать бесплатно" },
      pro: { name: "Pro", tag: "Для тех, кто учит регулярно", items: ["Всё из бесплатного", "Неограниченно слов и предложений", "Напоминания, утренний план и итоги дня", "Полная статистика: стадии памяти, удержание и история", "Ответы от живого человека, обычно в течение дня"], cta: "Взять Pro" },
      believer: { name: "Believer", tag: "Pro, и вы помогаете его строить", items: ["Всё из Pro", "Бета-функции раньше всех", "Значок Believer в приложении", "Голос в выборе того, что делать дальше", "Ваше имя на странице поддержавших, если хотите"], cta: "Стать Believer" },
    },
    popular: "Рекомендуем", soon: "Оплата скоро откроется. Пока ничего не списывается.", monthly: "По 30 дней. Остановить можно в любой момент: ничего не продлевается само.",
    compareTitle: "Сколько это, если по-ташкентски",
  },
  uz: {
    eyebrow: "Narxlar", perMonth: "30 kunga", forever: "doimiy",
    h2: '30 kunga <span class="mark" data-mark="highlight" data-hl="yellow">bitta gummadan</span> arzon.',
    lead: "Asosiy ilova doimo bepul. Pro va Believer 30 kunlik: uzoq tariflar ham, bekor qilish ham yoʻq.",
    plans: {
      free: { name: "Bepul", tag: "Butun asosiy ilova", items: ["Soʻzlarni gaplari bilan saqlash", "Har kuni aqlli takrorlash", "Natijalaringiz va ketma-ket kunlar", "Telegram, Mini App va brauzer kengaytmasi"], cta: "Bepul boshlash" },
      pro: { name: "Pro", tag: "Muntazam oʻrganuvchilar uchun", items: ["Bepul tarifdagi hamma narsa", "Cheksiz soʻz va gaplar", "Eslatmalar, ertalabki reja va kun yakuni hisoboti", "Toʻliq statistika: xotira bosqichlari, eslab qolish va tarix", "Haqiqiy odamdan javob, odatda bir kun ichida"], cta: "Pro olish" },
      believer: { name: "Believer", tag: "Pro, va siz uni qurishga yordam berasiz", items: ["Proʼdagi hamma narsa", "Beta imkoniyatlar hammadan oldin", "Ilovada Believer nishoni", "Keyin nima qilinishini tanlashda ovoz", "Xohlasangiz, ismingiz qoʻllab-quvvatlovchilar sahifasida"], cta: "Believer boʻlish" },
    },
    popular: "Tavsiya etamiz", soon: "Toʻlovlar tez orada ochiladi. Hozircha hech narsa yechilmaydi.", monthly: "Har safar 30 kun. Istalgan payt toʻxtatishingiz mumkin: hech narsa oʻzi uzaytirilmaydi.",
    compareTitle: "Toshkentcha hisoblasak",
  },
};


// What a price looks like in cash, drawn as a simple stylised picture: notes and coins on the paper.
// Not a copy of real banknote designs: our own shapes, colours only roughly like the real ones.
const NOTES = { 5_000: ["#2f8f83", "#d7f0ea"], 2_000: ["#3d6fb6", "#dde8f7"], 1_000: ["#8a5aa8", "#efe3f5"] };
const COINS = { 500: "bi", 200: "bi", 100: "silver", 50: "gold" };
export function cashFor(amount) {
  const out = [];
  let left = amount;
  for (const v of [...Object.keys(NOTES), ...Object.keys(COINS)].map(Number).sort((a, b) => b - a))
    while (left >= v) { out.push(v); left -= v; }
  return left ? [] : out;
}
const CASH_LABEL = {
  en: (parts) => `In cash: ${parts}`,
  ru: (parts) => `Наличными: ${parts}`,
  uz: (parts) => `Naqd pulda: ${parts}`,
};
function cashSvg(lang, amount) {
  const pieces = cashFor(amount);
  if (!pieces.length) return "";
  const notes = pieces.filter((v) => NOTES[v]);
  const coins = pieces.filter((v) => COINS[v]);
  const n = (v) => fmt(lang, v);
  let x = 4;
  let svg = "";
  notes.forEach((v, i) => {
    const [ink, paper] = NOTES[v];
    const nx = x + i * 14, ny = 8 + i * 4;
    svg += `<g transform="rotate(${-4 + i * 3} ${nx + 62} ${ny + 32})">
      <rect x="${nx + 2}" y="${ny + 4}" width="124" height="62" rx="6" fill="rgba(0,0,0,.12)"/>
      <rect x="${nx}" y="${ny}" width="124" height="62" rx="6" fill="${paper}" stroke="${ink}" stroke-width="1.6"/>
      <rect x="${nx + 6}" y="${ny + 6}" width="112" height="50" rx="3" fill="none" stroke="${ink}" stroke-width=".9" stroke-dasharray="2 2.5" opacity=".7"/>
      <circle cx="${nx + 92}" cy="${ny + 31}" r="15" fill="${ink}" opacity=".16"/>
      <path d="M${nx + 84} ${ny + 37} l8 -14 l8 14 z" fill="none" stroke="${ink}" stroke-width="1.4" opacity=".7"/>
      <text x="${nx + 12}" y="${ny + 25}" font-family="Inter, system-ui, sans-serif" font-size="15" font-weight="800" fill="${ink}">${n(v)}</text>
      <text x="${nx + 12}" y="${ny + 46}" font-family="Inter, system-ui, sans-serif" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${ink}" opacity=".85">SOʻM</text>
    </g>`;
  });
  x += 124 + (notes.length - 1) * 14 + 8;
  coins.forEach((v, i) => {
    const r = v >= 500 ? 21 : v >= 200 ? 19 : 17;
    const cx = x + r + i * 2, cy = 52 - (i % 2) * 10;
    const kind = COINS[v];
    const rim = kind === "gold" ? "#d6a83a" : kind === "bi" ? "#d6a83a" : "#b9bec7";
    const mid = kind === "gold" ? "#f1d27a" : kind === "bi" ? "#dfe3e8" : "#e8ebef";
    svg += `<g>
      <circle cx="${cx + 1.5}" cy="${cy + 2.5}" r="${r}" fill="rgba(0,0,0,.14)"/>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="${rim}" stroke="#8d7a4a" stroke-opacity=".35"/>
      <circle cx="${cx}" cy="${cy}" r="${r - 4.5}" fill="${mid}" stroke="#fff" stroke-opacity=".7"/>
      <text x="${cx}" y="${cy + 4.5}" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="${v >= 500 ? 12.5 : 12}" font-weight="800" fill="#4b4f57">${v}</text>
    </g>`;
    x += r * 2 + 6;
  });
  const w = Math.ceil(x + 4);
  const label = CASH_LABEL[lang](pieces.map((v) => som(lang, v)).join(" + "));
  return `<svg class="price-cash" viewBox="0 0 ${w} 86" width="${w}" height="86" role="img" aria-label="${label}"><title>${label}</title>${svg}</svg>`;
}

const CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

// The handwriting font has no ʻ (Uzbek oʻ, gʻ): sticky-note text uses ‘ in its place.
const hand = (s) => s.replace(/ʻ/g, "‘");

/** The pricing block's HTML, put into pages at build time (vite.config.js, <div data-pricing></div>). */
export function pricingHtml(lang = "en", { heading = "h2", links = {} } = {}) {
  const t = TEXT[lang] ?? TEXT.en;
  const notes = comparisons(lang);
  const tilts = ["-3deg", "2.5deg", "-1.5deg", "3deg", "-2deg"];
  const colors = ["", " sticky-pink", " sticky-blue", " sticky-green"];
  const card = (id) => {
    const p = t.plans[id];
    const price = PRICES[id];
    const mine = notes.filter((n) => n.plan === id);
    return `<article class="price-card price-${id}${id === "pro" ? " is-popular" : ""}">
          ${id === "pro" ? `<span class="price-badge">${t.popular}</span>` : ""}
          <h3>${p.name}</h3>
          <p class="price-tag">${p.tag}</p>
          <p class="price-amount"><b>${price ? som(lang, price) : som(lang, 0)}</b><span>${price ? t.perMonth : t.forever}</span></p>
          ${id === "pro" ? cashSvg(lang, price) : ""}
          ${mine.length ? `<p class="price-rotate" aria-live="off" data-rotate>${mine.map((n, i) => `<span${i ? " hidden" : ""}>${n.short}</span>`).join("")}</p>` : `<p class="price-rotate price-rotate-empty"></p>`}
          <ul class="price-list" role="list">${p.items.map((x) => `<li>${CHECK}<span>${x}</span></li>`).join("")}</ul>
          <a class="btn ${id === "pro" ? "btn-primary" : "btn-ghost"} price-btn" ${links[id] ?? 'data-link="bot"'}>${p.cta}</a>
        </article>`;
  };
  return `<section class="section pricing" id="pricing" aria-labelledby="pricing-title">
      <div class="wrap">
        <div class="section-head center">
          <span class="eyebrow">${t.eyebrow}</span>
          <${heading} id="pricing-title">${t.h2}</${heading}>
          <p class="lead">${t.lead}</p>
        </div>
        <div class="price-grid">${card("free")}${card("pro")}${card("believer")}</div>
        <p class="price-note">${t.monthly}${PAYMENTS_OPEN ? "" : ` ${t.soon}`}</p>
        <h3 class="price-compare-title">${t.compareTitle}</h3>
        <div class="price-notes">${notes
          .map(
            (n, i) => `<div class="sticky${colors[i % 4]}" role="note" style="--tilt:${tilts[i % 5]}"><span class="pin" aria-hidden="true"><i class="pin-shadow"></i><i class="pin-hole"></i><i class="pin-needle"></i><i class="pin-collar"></i><i class="pin-head"></i></span><p><b>${hand(n.short)}</b></p><small>${n.long}</small></div>`,
          )
          .join("")}</div>
      </div>
    </section>`;
}
