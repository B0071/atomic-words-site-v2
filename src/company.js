// The About us and Follow us pages, put into about/ and follow/ (each language) at build time
// (vite.config.js: <div data-about></div>, <div data-follow></div>).
// About us says only what the rest of the site already says. The founder's own note appears there,
// as on the home page, once it is approved (content/founder/README.md).
import { liveSocial, socialIcon } from "./social.js";

const BOT = "https://t.me/atomic_words_bot?start=src_landing";
const ext = 'target="_blank" rel="noopener"';

const ABOUT = {
  en: {
    eyebrow: "About us",
    h1: 'Words you keep, <span class="mark" data-mark="highlight" data-hl="yellow">one brick</span> at a time.',
    lead: "Atomic Words is a vocabulary app that lives in Telegram. It exists for one reason: so the words you learn stay learned.",
    whyTitle: "Why it exists",
    why: [
      "Every learner knows the pattern. A new word turns up on the bus, in class or in a video. You write it in a notebook, learn it for a test, and a few weeks later it's gone.",
      "That isn't laziness. A notebook can hold a word, but it can't tell you which words to go over today, or bring a word back just before you'd forget it.",
      "Atomic Words does both. You keep each word with the sentence you found it in, and a short daily review brings it back at the right moment. It runs inside Telegram, so there's nothing new to install and it's on every device you already use.",
    ],
    valuesTitle: "What we care about",
    values: [
      ["Words with their context", "A word on its own is easy to forget. The sentence you met it in shows how it's really used, so every word keeps it."],
      ["The right review, not more review", "You never decide what to review, when or how many. A few minutes a day is enough when each word comes back at the right time."],
      ["Where you already are", "Telegram on your phone and computer, a Chrome extension and a new tab page. Saving a word takes seconds, wherever you are."],
      ["Fair and simple", "Saving words is free and unlimited. Paid plans run 30 days at a time and nothing renews by itself. This site keeps only anonymous visit statistics: no cookies, no personal data."],
    ],
    whoTitle: "Who makes it",
    who: "Atomic Words is an independent project, shaped by what learners and teachers tell us. Questions and ideas you send to the bot are read by a real person.",
    more: [["Read our guides", "guides/"], ["Follow us", "follow/"]],
    ctaH: "Save your first word today.",
    ctaP: "One word, one sentence, two minutes.",
    cta: "Start free in Telegram",
  },
  ru: {
    eyebrow: "О нас",
    h1: 'Слова, которые остаются, <span class="mark" data-mark="highlight" data-hl="yellow">по кирпичику</span>.',
    lead: "Atomic Words — приложение для словарного запаса, которое живёт в Telegram. Оно существует ради одного: чтобы выученные слова оставались с вами.",
    whyTitle: "Зачем это всё",
    why: [
      "Каждый, кто учит язык, знает эту историю. Новое слово попадается в автобусе, на уроке или в видео. Вы записываете его в тетрадь, учите к контрольной, а через пару недель его уже нет.",
      "Дело не в лени. Тетрадь может хранить слово, но не подскажет, какие слова повторить сегодня, и не вернёт слово как раз перед тем, как вы его забудете.",
      "Atomic Words делает и то и другое. Каждое слово хранится вместе с предложением, где вы его встретили, а короткое ежедневное повторение возвращает его в нужный момент. Всё работает в Telegram: ничего не нужно устанавливать, и слова есть на всех ваших устройствах.",
    ],
    valuesTitle: "Что для нас важно",
    values: [
      ["Слова вместе с контекстом", "Отдельное слово легко забыть. Предложение, в котором вы его встретили, показывает, как оно употребляется, поэтому оно сохраняется вместе со словом."],
      ["Правильное повторение, а не больше повторений", "Вам не нужно решать, что, когда и сколько повторять. Пары минут в день хватает, когда каждое слово возвращается вовремя."],
      ["Там, где вы и так есть", "Telegram на телефоне и компьютере, расширение для Chrome и страница новой вкладки. Сохранить слово — дело нескольких секунд, где бы вы ни были."],
      ["Честно и просто", "Сохранять слова — бесплатно и без ограничений. Платные тарифы — по 30 дней, ничего не продлевается само. Этот сайт собирает только анонимную статистику посещений: без cookie и личных данных."],
    ],
    whoTitle: "Кто это делает",
    who: "Atomic Words — независимый проект, который растёт из того, что рассказывают ученики и учителя. Вопросы и идеи, которые вы пишете боту, читает живой человек.",
    more: [["Читать статьи", "guides/"], ["Мы в соцсетях", "follow/"]],
    ctaH: "Сохраните первое слово сегодня.",
    ctaP: "Одно слово, одно предложение, две минуты.",
    cta: "Начать бесплатно в Telegram",
  },
  uz: {
    eyebrow: "Biz haqimizda",
    h1: 'Esda qoladigan soʻzlar, <span class="mark" data-mark="highlight" data-hl="yellow">gʻishtma-gʻisht</span>.',
    lead: "Atomic Words — Telegramʼda ishlaydigan soʻz boyligi ilovasi. U bitta maqsad uchun bor: oʻrgangan soʻzlaringiz esingizda qolsin.",
    whyTitle: "Nega bu ilova bor",
    why: [
      "Til oʻrganayotgan har bir kishi bu holatni biladi. Yangi soʻz avtobusda, darsda yoki videoda uchraydi. Uni daftarga yozasiz, nazorat ishiga yodlaysiz, bir necha haftadan keyin esa u yoʻq boʻlib ketadi.",
      "Bu dangasalik emas. Daftar soʻzni saqlay oladi, lekin bugun qaysi soʻzlarni takrorlashni aytmaydi va soʻzni unutishingizdan sal oldin qaytarib bermaydi.",
      "Atomic Words ikkalasini ham qiladi. Har bir soʻz u uchragan gap bilan saqlanadi, har kungi qisqa takrorlash esa uni kerakli paytda qaytaradi. Hammasi Telegramʼda ishlaydi: hech narsa oʻrnatish shart emas va soʻzlaringiz barcha qurilmalaringizda bor.",
    ],
    valuesTitle: "Biz uchun nima muhim",
    values: [
      ["Soʻz — konteksti bilan", "Yolgʻiz soʻz tez unutiladi. U uchragan gap soʻz qanday ishlatilishini koʻrsatadi, shuning uchun har bir soʻz gapi bilan saqlanadi."],
      ["Koʻproq emas, toʻgʻri takrorlash", "Nimani, qachon va qancha takrorlashni oʻzingiz hal qilmaysiz. Har bir soʻz oʻz vaqtida qaytsa, kuniga bir necha daqiqa yetarli."],
      ["Siz allaqachon boʻlgan joyda", "Telefon va kompyuterda Telegram, Chrome kengaytmasi va yangi tab sahifasi. Soʻzni saqlash qayerda boʻlsangiz ham bir necha soniya oladi."],
      ["Halol va oddiy", "Soʻz saqlash bepul va cheksiz. Pullik tariflar 30 kundan, hech narsa oʻzi uzaytirilmaydi. Bu sayt faqat anonim tashrif statistikasini yigʻadi: cookie fayllarsiz, shaxsiy maʼlumotlarsiz."],
    ],
    whoTitle: "Uni kim yaratadi",
    who: "Atomic Words — mustaqil loyiha va u oʻquvchilar hamda oʻqituvchilar aytganlari asosida rivojlanadi. Botga yozgan savol va gʻoyalaringizni haqiqiy odam oʻqiydi.",
    more: [["Maqolalarni oʻqish", "guides/"], ["Bizni kuzating", "follow/"]],
    ctaH: "Birinchi soʻzingizni bugun saqlang.",
    ctaP: "Bitta soʻz, bitta gap, ikki daqiqa.",
    cta: "Telegramʼda bepul boshlash",
  },
};

const ICON_VALUES = [
  '<path d="M4 6h16M4 12h10M4 18h7"/>',
  '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
  '<rect x="3" y="5" width="13" height="10" rx="2"/><rect x="15" y="9" width="6" height="10" rx="1.5"/>',
  '<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
];
const svg = (p) =>
  `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;

export function aboutHtml(lang, base) {
  const t = ABOUT[lang] ?? ABOUT.en;
  const at = (p) => `${base}${lang === "en" ? "" : `${lang}/`}${p}`;
  return `<section class="page-hero about-hero">
        <div class="wrap center">
          <span class="eyebrow">${t.eyebrow}</span>
          <h1>${t.h1}</h1>
          <p class="lead">${t.lead}</p>
        </div>
      </section>
      <section class="section about-why" data-section="why" aria-labelledby="why-title">
        <div class="wrap about-narrow">
          <h2 id="why-title">${t.whyTitle}</h2>
          ${t.why.map((p) => `<p>${p}</p>`).join("\n          ")}
        </div>
      </section>
      <section class="section section-soft" data-section="values" aria-labelledby="values-title">
        <div class="wrap">
          <div class="section-head center"><h2 id="values-title">${t.valuesTitle}</h2></div>
          <div class="grid about-values">${t.values
            .map(([h, p], i) => `<article class="card"><span class="icon">${svg(ICON_VALUES[i])}</span><h3>${h}</h3><p>${p}</p></article>`)
            .join("")}</div>
        </div>
      </section>
      <section class="section" data-section="who" aria-labelledby="who-title">
        <div class="wrap about-narrow">
          <h2 id="who-title">${t.whoTitle}</h2>
          <p>${t.who}</p>
          <p class="about-more">${t.more.map(([l, p]) => `<a class="more-link" href="${at(p)}">${l} →</a>`).join("")}</p>
        </div>
      </section>
      <div data-founder></div>
      <section class="section" data-section="final">
        <div class="wrap">
          <div class="cta center">
            <h2>${t.ctaH}</h2>
            <p class="lead">${t.ctaP}</p>
            <div class="btn-row"><a class="btn btn-primary btn-lg" href="${BOT}" ${ext}>${t.cta}</a></div>
          </div>
        </div>
      </section>`;
}

const FOLLOW = {
  en: {
    eyebrow: "Follow us",
    h1: 'Tips and news, <span class="mark" data-mark="highlight" data-hl="yellow">wherever you read</span>.',
    lead: "Follow Atomic Words for short tips on learning words and news about the app.",
    open: "Open",
    botTitle: "Or just talk to us",
    botText: "Questions and ideas you send to the bot reach a real person.",
    bot: "Write to the bot",
  },
  ru: {
    eyebrow: "Мы в соцсетях",
    h1: 'Советы и новости <span class="mark" data-mark="highlight" data-hl="yellow">там, где вам удобно</span>.',
    lead: "Подписывайтесь на Atomic Words: короткие советы о том, как учить слова, и новости приложения.",
    open: "Открыть",
    botTitle: "Или просто напишите нам",
    botText: "Вопросы и идеи, которые вы пишете боту, читает живой человек.",
    bot: "Написать боту",
  },
  uz: {
    eyebrow: "Bizni kuzating",
    h1: 'Maslahatlar va yangiliklar <span class="mark" data-mark="highlight" data-hl="yellow">qulay joyingizda</span>.',
    lead: "Atomic Wordsʼni kuzating: soʻz oʻrganish boʻyicha qisqa maslahatlar va ilova yangiliklari.",
    open: "Ochish",
    botTitle: "Yoki bizga shunchaki yozing",
    botText: "Botga yozgan savol va gʻoyalaringizni haqiqiy odam oʻqiydi.",
    bot: "Botga yozish",
  },
};

export function followHtml(lang) {
  const t = FOLLOW[lang] ?? FOLLOW.en;
  const cards = liveSocial()
    .map(
      (s) => `<a class="follow-card follow-${s.id}" href="${s.href}" ${ext} data-track="follow-${s.id}">
            <span class="follow-icon">${socialIcon(s.id, 26)}</span>
            <span class="follow-text"><b>${s.name[lang]}</b><span>${s.about[lang]}</span></span>
            <span class="follow-go">${t.open} →</span>
          </a>`,
    )
    .join("\n          ");
  return `<section class="page-hero follow-hero">
        <div class="wrap center">
          <span class="eyebrow">${t.eyebrow}</span>
          <h1>${t.h1}</h1>
          <p class="lead">${t.lead}</p>
        </div>
      </section>
      <section class="section follow-section" data-section="channels">
        <div class="wrap follow-wrap">
          <div class="follow-list">
          ${cards}
          </div>
          <div class="follow-bot">
            <h2>${t.botTitle}</h2>
            <p>${t.botText}</p>
            <a class="btn btn-ghost btn-lg" href="${BOT}" ${ext}>${t.bot}</a>
          </div>
        </div>
      </section>`;
}
