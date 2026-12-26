// Questions people ask before they start: a short list above the home page's last Start button and the
// full list on faq/. With FAQPage structured data for search engines. Answers say only what the app does
// today (checked against the app's own texts and its privacy policy); prices come from src/pricing.js.
import { PAYMENTS_OPEN, PRICES } from "./pricing.js";

const BOT = "https://t.me/atomic_words_bot?start=src_landing";
const ext = 'target="_blank" rel="noopener"';
const fmt = (n, lang) => n.toLocaleString("en-US").replace(/,/g, lang === "en" ? "," : "\u00a0");

// Which questions the home page shows, in this order (keys of QA).
const HOME = ["free", "telegram", "computer", "stop", "flashcards"];

const QA = {
  en: (L) => ({
    free: [
      "Is it free?",
      `Yes. You can start and keep learning for free. Besides the Free plan there are two paid plans: Pro, ${fmt(PRICES.pro, "en")} so'm, and Believer, ${fmt(PRICES.believer, "en")} so'm, each for 30 days. Nothing renews by itself.${PAYMENTS_OPEN ? "" : " Payments open soon; nothing is charged yet."} <a href="${L("pricing/")}">See the plans</a>.`,
    ],
    telegram: [
      "Do I need Telegram?",
      "Yes. Atomic Words lives in Telegram: the bot and the Mini App open there, and the Chrome extension signs you in with your Telegram account. There's nothing else to install.",
    ],
    computer: [
      "Does it work on a computer?",
      "Yes. Open the Mini App in Telegram for Windows, macOS or Linux, or in Telegram Web. There's also a Chrome extension that saves a word with its sentence from any web page, and a new tab page. Your words are the same on your phone and computer.",
    ],
    stop: [
      "What happens to my saved words if I stop paying?",
      "They stay. Everything you saved, with its sentences and progress, is kept until you delete it yourself, whatever plan you're on.",
    ],
    private: [
      "Is my data private?",
      "We keep what the app needs to work: your Telegram ID and name, the words you save, and your progress. We don't sell your data and don't show ads. If you join a class, your teacher sees only your name, when you last studied and your progress on the homework words. You can delete any words, or all of them, in Settings, and ask us through the app to delete your account.",
    ],
    levels: [
      "What levels is it for?",
      "Any level. You learn the words you meet yourself, so it suits a beginner as well as an advanced learner. Each word shows its level, from A1 to C2, and menus and explanations can be in Uzbek, Russian or English.",
    ],
    teachers: [
      "Can teachers use it with a class?",
      `Yes, with teacher mode in the app menu. Make a class, share its invite link and give words as homework. Students add them in one tap and review them as usual; you see each student's progress on the homework words and when they last studied. <a href="${L("developers/#teachers")}">More for schools</a>.`,
    ],
    flashcards: [
      "How is it different from a flashcard app?",
      "You don't make cards by hand: send a sentence with the word in [brackets] and it's saved with that sentence and its meaning. Reviews are planned for you, and besides flashcards you practise in other ways: multiple choice, matching, fill the gap, spelling, a crossword and writing your own sentence. And it's all inside Telegram.",
    ],
  }),
  ru: (L) => ({
    free: [
      "Это бесплатно?",
      `Да. Начать и продолжать учиться можно бесплатно. Кроме бесплатного тарифа есть два платных: Pro за ${fmt(PRICES.pro, "ru")} сум и Believer за ${fmt(PRICES.believer, "ru")} сум, каждый на 30 дней. Ничего не продлевается само.${PAYMENTS_OPEN ? "" : " Оплата скоро откроется, пока ничего не списывается."} <a href="${L("pricing/")}">Тарифы</a>.`,
    ],
    telegram: [
      "Нужен ли Telegram?",
      "Да. Atomic Words живёт в Telegram: бот и Mini App открываются там, а расширение для Chrome входит через ваш аккаунт Telegram. Больше ничего устанавливать не нужно.",
    ],
    computer: [
      "Работает ли на компьютере?",
      "Да. Откройте Mini App в Telegram для Windows, macOS или Linux или в Telegram Web. Есть и расширение для Chrome, которое сохраняет слово с предложением с любой страницы, и страница новой вкладки. Слова одни и те же на телефоне и компьютере.",
    ],
    stop: [
      "Что будет с моими словами, если я перестану платить?",
      "Они останутся. Всё, что вы сохранили, с предложениями и прогрессом, хранится, пока вы сами это не удалите, на любом тарифе.",
    ],
    private: [
      "Мои данные в безопасности?",
      "Мы храним то, что нужно для работы приложения: ваш Telegram ID и имя, сохранённые слова и прогресс. Мы не продаём данные и не показываем рекламу. Если вы в классе, учитель видит только ваше имя, когда вы занимались в последний раз и прогресс по словам из заданий. Любые слова или все сразу можно удалить в настройках, а удалить аккаунт — попросив нас через приложение.",
    ],
    levels: [
      "Для какого уровня?",
      "Для любого. Вы учите слова, которые встречаете сами, поэтому приложение подходит и начинающим, и продвинутым. У каждого слова указан уровень от A1 до C2, а меню и объяснения могут быть на узбекском, русском или английском.",
    ],
    teachers: [
      "Могут ли учителя использовать его с классом?",
      `Да, в режиме учителя в меню приложения. Создайте класс, отправьте ссылку-приглашение и задавайте слова на дом. Ученики добавляют их одним касанием и повторяют как обычно, а вы видите прогресс каждого по словам из заданий и когда он занимался в последний раз. <a href="${L("developers/#teachers")}">Подробнее для школ</a>.`,
    ],
    flashcards: [
      "Чем это отличается от приложения с карточками?",
      "Карточки не нужно делать вручную: отправьте предложение со словом в [скобках], и оно сохранится вместе с этим предложением и значением. Повторения планируются за вас, а кроме карточек есть и другие упражнения: выбор ответа, пары, пропуски, написание, кроссворд и своё предложение. И всё это внутри Telegram.",
    ],
  }),
  uz: (L) => ({
    free: [
      "Bu bepulmi?",
      `Ha. Bepul boshlab, bepul oʻrganishda davom etishingiz mumkin. Bepul tarifdan tashqari ikkita pullik tarif bor: Pro — ${fmt(PRICES.pro, "uz")} soʻm va Believer — ${fmt(PRICES.believer, "uz")} soʻm, har biri 30 kunga. Hech narsa oʻzi uzaytirilmaydi.${PAYMENTS_OPEN ? "" : " Toʻlovlar tez orada ochiladi, hozircha hech narsa yechilmaydi."} <a href="${L("pricing/")}">Tariflar</a>.`,
    ],
    telegram: [
      "Telegram kerakmi?",
      "Ha. Atomic Words Telegramʼda ishlaydi: bot va Mini App oʻsha yerda ochiladi, Chrome kengaytmasi esa Telegram akkauntingiz orqali kiradi. Boshqa hech narsa oʻrnatish shart emas.",
    ],
    computer: [
      "Kompyuterda ishlaydimi?",
      "Ha. Mini Appʼni Windows, macOS yoki Linux uchun Telegramʼda yoki Telegram Webʼda oching. Istalgan sahifadan soʻzni gapi bilan saqlaydigan Chrome kengaytmasi va yangi tab sahifasi ham bor. Soʻzlaringiz telefon va kompyuterda bir xil.",
    ],
    stop: [
      "Toʻlashni toʻxtatsam, saqlangan soʻzlarim nima boʻladi?",
      "Ular qoladi. Saqlagan hamma narsangiz gaplari va natijalari bilan, qaysi tarifda boʻlishingizdan qatʼi nazar, oʻzingiz oʻchirmaguningizcha saqlanadi.",
    ],
    private: [
      "Maʼlumotlarim maxfiymi?",
      "Ilova ishlashi uchun keraklisini saqlaymiz: Telegram ID va ismingiz, saqlagan soʻzlaringiz va natijangiz. Maʼlumotlaringizni sotmaymiz va reklama koʻrsatmaymiz. Sinfga qoʻshilsangiz, oʻqituvchi faqat ismingizni, oxirgi marta qachon oʻqiganingizni va vazifa soʻzlari boʻyicha natijangizni koʻradi. Istalgan soʻzni yoki hammasini Sozlamalarda oʻchirishingiz, akkauntni oʻchirishni esa ilova orqali bizdan soʻrashingiz mumkin.",
    ],
    levels: [
      "Qaysi daraja uchun?",
      "Istalgan daraja uchun. Oʻzingizga uchragan soʻzlarni oʻrganasiz, shuning uchun ilova boshlovchiga ham, yuqori darajadagilarga ham mos. Har bir soʻzning A1 dan C2 gacha darajasi koʻrsatiladi, menyu va izohlar esa oʻzbek, rus yoki ingliz tilida boʻlishi mumkin.",
    ],
    teachers: [
      "Oʻqituvchilar uni sinf bilan ishlata oladimi?",
      `Ha, ilova menyusidagi oʻqituvchi rejimi orqali. Sinf yarating, taklif havolasini yuboring va soʻzlarni uyga vazifa qilib bering. Oʻquvchilar ularni bir bosishda qoʻshib, odatdagidek takrorlaydi, siz esa har birining vazifa soʻzlari boʻyicha natijasini va oxirgi marta qachon oʻqiganini koʻrasiz. <a href="${L("developers/#teachers")}">Maktablar uchun batafsil</a>.`,
    ],
    flashcards: [
      "Kartochkalar ilovasidan farqi nima?",
      "Kartochkalarni qoʻlda yasash shart emas: soʻz [qavs] ichida boʻlgan gapni yuboring, u shu gap va maʼnosi bilan saqlanadi. Takrorlashlar siz uchun rejalanadi, kartochkalardan tashqari boshqa mashqlar ham bor: test, juftlash, boʻshliqni toʻldirish, imlo, krossvord va oʻz gapingizni yozish. Va hammasi Telegram ichida.",
    ],
  }),
};

const TXT = {
  en: { title: "Questions before you start", more: "All questions", eyebrow: "FAQ", lead: "Short answers to what people ask before they start.", cta: "Start free", small: "Opens in Telegram" },
  ru: { title: "Вопросы перед началом", more: "Все вопросы", eyebrow: "Вопросы", lead: "Короткие ответы на то, что спрашивают перед началом.", cta: "Начать бесплатно", small: "Откроется в Telegram" },
  uz: { title: "Boshlashdan oldingi savollar", more: "Barcha savollar", eyebrow: "Savollar", lead: "Boshlashdan oldin beriladigan savollarga qisqa javoblar.", cta: "Bepul boshlash", small: "Telegramʼda ochiladi" },
};

const strip = (s) => s.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

function list(qa, keys) {
  return `<div class="guide-faq faq-list">${keys
    .map((k) => `<details><summary>${qa[k][0]}</summary><p>${qa[k][1]}</p></details>`)
    .join("")}</div>`;
}

function schema(qa, keys) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: keys.map((k) => ({ "@type": "Question", name: qa[k][0], acceptedAnswer: { "@type": "Answer", text: strip(qa[k][1]) } })),
  };
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;
}

export function faqHtml(lang, { page = false, base = "/" } = {}) {
  const L = (p) => `${base}${lang === "en" ? "" : `${lang}/`}${p}`;
  const qa = (QA[lang] ?? QA.en)(L);
  const t = TXT[lang] ?? TXT.en;
  if (!page)
    return `<section class="section faq-home" data-section="faq" aria-labelledby="faq-title">
        <div class="wrap faq-narrow">
          <h2 id="faq-title" class="center">${t.title}</h2>
          ${list(qa, HOME)}
          <p class="center faq-more"><a class="more-link" href="${L("faq/")}">${t.more} →</a></p>
        </div>
        ${schema(qa, HOME)}
      </section>`;
  const keys = Object.keys(qa);
  return `<section class="page-hero" data-section="faq" aria-labelledby="faq-title">
        <div class="wrap faq-narrow">
          <div class="center">
            <span class="eyebrow">${t.eyebrow}</span>
            <h1 id="faq-title">${t.title}</h1>
            <p class="lead">${t.lead}</p>
          </div>
          ${list(qa, keys)}
          <div class="btn-row center one-cta"><a class="btn btn-primary btn-lg" href="${BOT}" ${ext} data-track="start-faq"><span>${t.cta}</span><small>${t.small}</small></a></div>
        </div>
        ${schema(qa, keys)}
      </section>`;
}
