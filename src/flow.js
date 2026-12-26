// "How Atomic Words works": where words come in, the one word bank, how they're practised, and how they come
// out as active words. Shown on one-app/ (src/onetool.js). The lines and the travelling words are drawn
// by src/flow-play.js. Only places and study modes the app really has.

const T = {
  en: {
    eyebrow: "How it works",
    h: "From a word you meet to a word you use.",
    lead: "Words come in from wherever you meet them, go into one word bank, and leave through practice as words you can actually use.",
    cols: ["You meet a word", "One word bank", "You practise it", "You can use it"],
    src: [
      ["Telegram bot", "A sentence with the [word]"],
      ["AW Saved Messages", "Plain words wait 48 hours"],
      ["Chrome extension", "Select a word on any web page"],
      ["Listener", "A YouTube video with its text"],
      ["Mini App", "Type a word in"],
      ["Import", "A list or an Anki deck"],
    ],
    bank: ["Your words", "Each with its sentence and meaning"],
    study: [
      ["New words", "A first review the day you save them"],
      ["Spaced review", "Back just before you'd forget"],
      ["Recognise it", "Flashcards, multiple choice, match, listen and pick"],
      ["Judge it", "Right or wrong: is it used correctly?"],
      ["Write it", "Fill the gap, unscramble, spell it, crossword"],
      ["Use it", "Your own sentence, checked by AI"],
    ],
    out: ["Active words", "Words you know and can use"],
    legend: ["just met", "saved", "practising", "active"],
    sample: "Sample words",
  },
  ru: {
    eyebrow: "Как это работает",
    h: "От встреченного слова к слову, которым вы пользуетесь.",
    lead: "Слова приходят оттуда, где вы их встретили, попадают в один словарь и через практику становятся словами, которыми вы действительно пользуетесь.",
    cols: ["Вы встречаете слово", "Один словарь", "Вы его тренируете", "Вы им пользуетесь"],
    src: [
      ["Telegram-бот", "Предложение со [словом]"],
      ["«AW Избранное»", "Отдельные слова ждут 48 часов"],
      ["Расширение для Chrome", "Выделите слово на любой странице"],
      ["«Аудирование»", "Видео с YouTube и его текст"],
      ["Mini App", "Впишите слово сами"],
      ["Импорт", "Список или колода Anki"],
    ],
    bank: ["Ваши слова", "Каждое с предложением и значением"],
    study: [
      ["Новые слова", "Первое повторение в день сохранения"],
      ["Интервальное повторение", "Как раз перед тем, как забудете"],
      ["Узнать", "Карточки, выбор ответа, пары, аудио"],
      ["Оценить", "Верно или нет: правильно ли употреблено?"],
      ["Написать", "Пропуск, порядок букв, написание, кроссворд"],
      ["Употребить", "Своё предложение, ИИ его проверит"],
    ],
    out: ["Активные слова", "Слова, которые вы знаете и используете"],
    legend: ["только встретили", "сохранено", "тренируется", "активное"],
    sample: "Примеры слов",
  },
  uz: {
    eyebrow: "Qanday ishlaydi",
    h: "Uchragan soʻzdan ishlatadigan soʻzgacha.",
    lead: "Soʻzlar sizga qayerda uchrasa, oʻsha yerdan keladi, bitta soʻz bankiga tushadi va mashq orqali haqiqatan ishlatadigan soʻzlaringizga aylanadi.",
    cols: ["Soʻz uchraydi", "Bitta soʻz banki", "Uni mashq qilasiz", "Uni ishlatasiz"],
    src: [
      ["Telegram bot", "[Soʻz] qatnashgan gap"],
      ["«AW Saqlangan xabarlar»", "Alohida soʻzlar 48 soat kutadi"],
      ["Chrome kengaytmasi", "Istalgan sahifada soʻzni belgilang"],
      ["«Tinglovchi»", "YouTube video va uning matni"],
      ["Mini App", "Soʻzni oʻzingiz yozing"],
      ["Import", "Roʻyxat yoki Anki toʻplami"],
    ],
    bank: ["Soʻzlaringiz", "Har biri gapi va maʼnosi bilan"],
    study: [
      ["Yangi soʻzlar", "Saqlangan kuni birinchi takrorlash"],
      ["Intervalli takrorlash", "Unutishingizdan sal oldin"],
      ["Tanish", "Kartochkalar, test, juftlash, tinglab tanlash"],
      ["Baholash", "Toʻgʻrimi yoki notoʻgʻri ishlatilganmi?"],
      ["Yozish", "Boʻshliq, harflar tartibi, imlo, krossvord"],
      ["Ishlatish", "Oʻz gapingiz, AI tekshiradi"],
    ],
    out: ["Faol soʻzlar", "Biladigan va ishlatadigan soʻzlaringiz"],
    legend: ["endi uchradi", "saqlandi", "mashqda", "faol"],
    sample: "Namuna soʻzlar",
  },
};

const node = ([h, p], cls = "", i = 0) =>
  `<div class="flow-node ${cls}" data-i="${i}"><b>${h}</b><span>${p}</span></div>`;

export function flowHtml(lang) {
  const t = T[lang] ?? T.en;
  const col = (i, cls, body) => `<div class="flow-col ${cls}"><h3 class="flow-h">${t.cols[i]}</h3>${body}</div>`;
  return `<section class="section flow-section" data-section="flow" aria-labelledby="flow-title">
        <div class="wrap">
          <div class="section-head center">
            <span class="eyebrow">${t.eyebrow}</span>
            <h2 id="flow-title">${t.h}</h2>
            <p class="lead">${t.lead}</p>
          </div>
          <div class="flow" data-flow>
            <svg class="flow-lines" aria-hidden="true"></svg>
            ${col(0, "flow-src", t.src.map((s, i) => node(s, "flow-from", i)).join(""))}
            ${col(1, "flow-bankcol", node(t.bank, "flow-bank"))}
            ${col(2, "flow-study", t.study.map((s, i) => node(s, "flow-mode", i)).join(""))}
            ${col(3, "flow-outcol", `${node(t.out, "flow-out")}<div class="flow-made" aria-hidden="true"></div>`)}
            <div class="flow-words" aria-hidden="true"></div>
          </div>
          <p class="flow-legend"><span class="fw s0">${t.legend[0]}</span><span class="fw s1">${t.legend[1]}</span><span class="fw s2">${t.legend[2]}</span><span class="fw s3">${t.legend[3]}</span><small>${t.sample}</small></p>
        </div>
      </section>`;
}
