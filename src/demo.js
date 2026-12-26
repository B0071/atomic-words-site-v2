// A small working copy of the Atomic Words Mini App for the home page.
// Runs entirely in the browser with sample words; nothing is sent or stored.

const LANG = ["ru", "uz"].includes(document.documentElement.lang) ? document.documentElement.lang : "en";

const T = {
  en: {
    explore: "Explore", words: "Words", study: "Study",
    home: "Home", chats: "Chats", hello: "Good morning", homeToday: "Today's review",
    homeDue: (n) => (n === 1 ? "1 word to review today" : `${n} words to review today`),
    homeTip: "Tip: tap a dotted word in Explore to save it with its sentence.",
    pinned: "Pinned", savedTitle: "AW Saved Messages", savedSub: "Notes, words, pictures and voice",
    tobySub: "Say hi", chatModes: [["Collocations", "Paste a sentence, get its chunks"], ["Translate", "Text in, text out"], ["Definition", "A word and its meanings"], ["Check my sentence", "Corrections with a short why"]],
    savedIntro: "A word sent without [brackets] waits here for 48 hours. Tap + Flashcard to keep it.",
    expires: "expires in 48 h", flashcard: "Flashcard", carded: "Flashcard added",
    inApp: "This chat works in the real app", fullscreen: "Full screen", exitFull: "Close full screen",
    todays: "Today's read", meta: "Stories · 2 min",
    howRead: "Tap a dotted word for its meaning, then save it.",
    save: "Save word", saved: "Saved", close: "Close",
    savedToast: (w) => `“${w}” saved with its sentence`,
    meaning: "Meaning", example: "Your sentence", stage: "Stage", next: "Next review",
    new: "New", learning: "Learning", learned: "Learned",
    dueNow: "due now", dueIn: (d) => `due in ${d}`, addedToday: "added today", justAdded: "Just added",
    wordsCount: (n) => `${n} words · newest`,
    reviewTitle: (n) => (n === 1 ? "1 word to review" : `${n} words to review`),
    reviewSub: "about a minute",
    startReview: "Start review", nothingDue: "Nothing to review. Save a word in Explore first.",
    fill: "Fill the gap", show: "Show answer", hint: "Hint",
    rates: ["Again", "Hard", "Good", "Easy"], gaps: ["1 min", "1 day", "3 days", "7 days"],
    done: "Round done", doneSub: "Each word comes back just before you'd forget it:",
    comesBack: (g) => `in ${g}`,
    again: "Review again", real: "Keep your own words in Telegram",
    back: "Back", of: (a, b) => `${a} of ${b}`,
    unitsNow: "now",
  },
  ru: {
    explore: "Обзор", words: "Слова", study: "Практика",
    home: "Главная", chats: "Чаты", hello: "Доброе утро", homeToday: "Повторение на сегодня",
    homeDue: (n) => `${n} ${plural(n, "слово", "слова", "слов")} на сегодня`,
    homeTip: "Совет: нажмите на подчёркнутое слово в «Обзоре», чтобы сохранить его с предложением.",
    pinned: "Закреплено", savedTitle: "AW Избранное", savedSub: "Заметки, слова, фото и голос",
    tobySub: "Поздоровайся", chatModes: [["Словосочетания", "Вставьте предложение — найдём обороты"], ["Перевод", "Текст в текст"], ["Определение", "Слово и его значения"], ["Проверь предложение", "Исправления с объяснением"]],
    savedIntro: "Слово без [скобок] ждёт здесь 48 часов. Нажмите «+ Карточка», чтобы сохранить его.",
    expires: "удалится через 48 ч", flashcard: "Карточка", carded: "Карточка добавлена",
    inApp: "Этот чат работает в настоящем приложении", fullscreen: "Во весь экран", exitFull: "Свернуть",
    todays: "Текст дня", meta: "Истории · 2 мин",
    howRead: "Нажмите на подчёркнутое слово, чтобы увидеть значение, и сохраните его.",
    save: "Сохранить", saved: "Сохранено", close: "Закрыть",
    savedToast: (w) => `«${w}» сохранено вместе с предложением`,
    meaning: "Значение", example: "Ваше предложение", stage: "Этап", next: "Следующее повторение",
    new: "Новое", learning: "Изучается", learned: "Выучено",
    dueNow: "пора повторить", dueIn: (d) => `через ${d}`, addedToday: "добавлено сегодня", justAdded: "Только что",
    wordsCount: (n) => `${n} ${plural(n, "слово", "слова", "слов")} · новые сверху`,
    reviewTitle: (n) => `${n} ${plural(n, "слово", "слова", "слов")} на повторение`,
    reviewSub: "около минуты",
    startReview: "Начать повторение", nothingDue: "Пока нечего повторять. Сначала сохраните слово в «Обзоре».",
    fill: "Заполните пропуск", show: "Показать ответ", hint: "Подсказка",
    rates: ["Снова", "Трудно", "Хорошо", "Легко"], gaps: ["1 мин", "1 день", "3 дня", "7 дней"],
    done: "Раунд пройден", doneSub: "Каждое слово вернётся незадолго до того, как вы бы его забыли:",
    comesBack: (g) => `через ${g}`,
    again: "Повторить ещё раз", real: "Сохраняйте свои слова в Telegram",
    back: "Назад", of: (a, b) => `${a} из ${b}`,
    unitsNow: "сейчас",
  },
  uz: {
    explore: "Kashf et", words: "Soʻzlar", study: "Mashq",
    home: "Bosh sahifa", chats: "Chatlar", hello: "Xayrli tong", homeToday: "Bugungi takrorlash",
    homeDue: (n) => `Bugun ${n} ta soʻzni takrorlang`,
    homeTip: "Maslahat: «Kashf et»dagi tagiga chizilgan soʻzga bosib, uni gapi bilan saqlang.",
    pinned: "Qadalgan", savedTitle: "AW Saqlangan xabarlar", savedSub: "Qaydlar, soʻzlar, rasm va ovoz",
    tobySub: "Salom deb yozing", chatModes: [["Soʻz birikmalari", "Gap qoʻying, birikmalarini oling"], ["Tarjima", "Matn kiriting, tarjima oling"], ["Taʼrif", "Soʻz va uning maʼnolari"], ["Gapimni tekshir", "Tuzatish va qisqa izoh"]],
    savedIntro: "[Qavs]siz yuborilgan soʻz bu yerda 48 soat kutadi. Saqlash uchun «+ Kartochka»ni bosing.",
    expires: "48 soatdan keyin oʻchadi", flashcard: "Kartochka", carded: "Kartochka qoʻshildi",
    inApp: "Bu chat haqiqiy ilovada ishlaydi", fullscreen: "Toʻliq ekran", exitFull: "Toʻliq ekrandan chiqish",
    todays: "Bugungi matn", meta: "Hikoyalar · 2 daq.",
    howRead: "Maʼnosini koʻrish uchun tagiga chizilgan soʻzga bosing va uni saqlang.",
    save: "Saqlash", saved: "Saqlandi", close: "Yopish",
    savedToast: (w) => `«${w}» gapi bilan saqlandi`,
    meaning: "Maʼnosi", example: "Sizning gapingiz", stage: "Bosqich", next: "Keyingi takrorlash",
    new: "Yangi", learning: "Oʻrganilmoqda", learned: "Oʻrganildi",
    dueNow: "takrorlash vaqti", dueIn: (d) => `${d}dan keyin`, addedToday: "bugun qoʻshildi", justAdded: "Hozirgina",
    wordsCount: (n) => `${n} ta soʻz · yangilari yuqorida`,
    reviewTitle: (n) => `Takrorlash uchun ${n} ta soʻz`,
    reviewSub: "taxminan bir daqiqa",
    startReview: "Takrorlashni boshlash", nothingDue: "Hozircha takrorlash yoʻq. Avval «Kashf et»da soʻz saqlang.",
    fill: "Boʻshliqni toʻldiring", show: "Javobni koʻrsatish", hint: "Ishora",
    rates: ["Yana", "Qiyin", "Yaxshi", "Oson"], gaps: ["1 daqiqa", "1 kun", "3 kun", "7 kun"],
    done: "Raund tugadi", doneSub: "Har bir soʻz siz unutishingizdan sal oldin qaytadi:",
    comesBack: (g) => `${g}dan keyin`,
    again: "Yana takrorlash", real: "Oʻz soʻzlaringizni Telegramʼda saqlang",
    back: "Orqaga", of: (a, b) => `${a} / ${b}`,
    unitsNow: "hozir",
  },
}[LANG];

function plural(n, one, few, many) {
  const a = n % 10, b = n % 100;
  if (a === 1 && b !== 11) return one;
  if (a >= 2 && a <= 4 && (b < 12 || b > 14)) return few;
  return many;
}

// The story the app shows as "Today's read", with five words to try.
const STORY = [
  "It was raining, and the bus was full. Anna was ", ["exhausted"], " after a long day at work. She saw one empty seat at the back and walked quickly towards it. ",
  "Then she noticed an old man ", ["heading for"], " the same seat. She ", ["hesitated"], " for a second, then smiled and ", ["stepped aside"], ". ",
  "The man looked ", ["grateful"], ", and he sat down with a quiet sigh.",
];

const WORDS = {
  exhausted: {
    ipa: "/ɪɡˈzɔːstɪd/", pos: "adj",
    sentence: "Anna was exhausted after a long day at work.",
    gap: "Anna was ____ after a long day at work.",
    m: { en: "extremely tired", ru: "измотанный, очень уставший", uz: "juda charchagan, holdan toygan" },
  },
  "heading for": {
    ipa: "/ˈhedɪŋ fɔː/", pos: "phrase",
    sentence: "She noticed an old man heading for the same seat.",
    gap: "She noticed an old man ____ the same seat.",
    m: { en: "going towards a place", ru: "направляться к чему-то", uz: "biror joy tomon yoʻl olmoq" },
  },
  hesitated: {
    ipa: "/ˈhezɪteɪtɪd/", pos: "verb",
    sentence: "She hesitated for a second, then smiled.",
    gap: "She ____ for a second, then smiled.",
    m: { en: "stopped for a moment because she wasn't sure", ru: "помедлила, заколебалась", uz: "ikkilandi, bir zum toʻxtab qoldi" },
  },
  "stepped aside": {
    ipa: "/stept əˈsaɪd/", pos: "phrase",
    sentence: "She smiled and stepped aside.",
    gap: "She smiled and ____.",
    m: { en: "moved to one side to let someone pass", ru: "отошла в сторону, уступила", uz: "chetga chiqdi, yoʻl berdi" },
  },
  grateful: {
    ipa: "/ˈɡreɪtfl/", pos: "adj",
    sentence: "The man looked grateful.",
    gap: "The man looked ____.",
    m: { en: "thankful; wanting to say thank you", ru: "благодарный", uz: "minnatdor" },
  },
  // already in the sample list
  prescription: {
    ipa: "/prɪˈskrɪpʃn/", pos: "noun",
    sentence: "The doctor gave me a prescription.",
    gap: "The doctor gave me a ____.",
    m: { en: "a doctor's note for medicine", ru: "рецепт (от врача)", uz: "retsept (shifokordan)" },
    stage: "learning", seeded: true, due: true,
  },
  commute: {
    ipa: "/kəˈmjuːt/", pos: "verb",
    sentence: "I commute to work by bus.",
    gap: "I ____ to work by bus.",
    m: { en: "to travel to work and back", ru: "ездить на работу и обратно", uz: "ishga qatnamoq" },
  },
  "give up": {
    ipa: "/ɡɪv ʌp/", pos: "phrase",
    sentence: "She gave up after two years.",
    gap: "She ____ after two years.",
    m: { en: "to stop trying", ru: "сдаться, бросить", uz: "taslim boʻlmoq, tashlab qoʻymoq" },
    stage: "learned", seeded: true, due: false, dueIn: { en: "30d", ru: "30 дн.", uz: "30 kun" },
  },
};

// The tab icons are the real app's (public/app/tab-icons.js): an outline, filled when the tab is open.
const TAB_PATHS = {
  home: ['<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9v12h14V9"/><path d="M10 21v-6h4v6"/>', '<path d="M12 3 3 10.5V20a1 1 0 0 0 1 1h5.5v-6h5v6H20a1 1 0 0 0 1-1v-9.5z"/>'],
  words: ['<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>', '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/><path class="cut" d="M12 8v10"/>'],
  chats: ['<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>', '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'],
  explore: ['<path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"/><circle cx="12" cy="12" r="10"/>', '<circle cx="12" cy="12" r="10"/><path class="hole" d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"/>'],
  study: ['<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/><path d="M22 10v6"/>', '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12.5V17c3 2 9 2 12 0v-4.5l-6 3z"/><path d="M22 10v6"/>'],
};
const svg24 = (paths, fill) => `<svg viewBox="0 0 24 24" width="22" height="22" fill="${fill ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
const tabIcon = (name) => `<i class="dm-ico">${svg24(TAB_PATHS[name][0])}${svg24(TAB_PATHS[name][1], true).replace("<svg", '<svg class="filled"')}</i>`;

const ICONS = {
  chat_toby: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  chat_0: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
  chat_1: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6"/></svg>',
  chat_2: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
  chat_3: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  bookmark: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
  expand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>',
  shrink: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7"/></svg>',
  explore: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></svg>',
  words: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5.5c3-1.3 6-1.3 9 .5 3-1.8 6-1.8 9-.5V19c-3-1.3-6-1.3-9 .5-3-1.8-6-1.8-9-.5z"/><path d="M12 6v13.5"/></svg>',
  study: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10.5 9.5v5l4-2.5z" fill="currentColor"/></svg>',
};

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const underline = (sentence, word) => {
  // underline the word, or for phrasal forms ("gave up") each part
  const forms = word === "give up" ? ["gave", "up"] : [word];
  let html = esc(sentence);
  for (const f of forms) html = html.replace(new RegExp(`\\b${f}\\b`), `<u>${f}</u>`);
  return html;
};

function initDemo(root) {
  const steps = document.querySelectorAll("[data-demo-step]");
  const state = { tab: "explore", saved: [], open: null, detail: null, review: null, chat: null, inbox: ["commute"], done: { save: false, card: false, review: false } };

  root.innerHTML = `
    <div class="dm-screen" data-screen></div>
    <div class="dm-sheet" data-sheet hidden role="dialog" aria-modal="false"></div>
    <div class="dm-toast" data-toast role="status" aria-live="polite"></div>
    <nav class="dm-tabs" aria-label="Demo">
      ${["home", "words", "chats", "explore", "study"].map((t) => `<button type="button" data-tab="${t}">${tabIcon(t)}<span>${T[t]}</span><b class="dm-badge" data-badge="${t}" hidden></b></button>`).join("")}
    </nav>`;
  const screen = root.querySelector("[data-screen]");
  const sheet = root.querySelector("[data-sheet]");
  const toast = root.querySelector("[data-toast]");

  const list = () => [...state.saved.map((w) => ({ w, fresh: true })), { w: "prescription" }, { w: "give up" }];
  const due = () => [...state.saved, "prescription"];

  function mark(step) {
    if (state.done[step]) return;
    state.done[step] = true;
    steps.forEach((s) => s.dataset.demoStep === step && s.classList.add("is-done"));
  }

  // what the visitor should try next: drives the pulsing hint
  function nextHint() {
    if (!state.done.save) return state.open ? "save" : "word";
    if (!state.done.card) return "tab-words";
    if (!state.done.review) return "tab-study";
    return null;
  }

  function render() {
    root.querySelectorAll("[data-tab]").forEach((b) => b.setAttribute("aria-current", b.dataset.tab === state.tab ? "page" : "false"));
    const badge = root.querySelector('[data-badge="words"]');
    badge.hidden = !state.saved.length;
    badge.textContent = state.saved.length;
    const sb = root.querySelector('[data-badge="study"]');
    sb.hidden = !!state.review || state.done.review;
    sb.textContent = due().length;

    root.dataset.view = state.tab === "chats" && state.chat ? "chat" : state.tab;
    if (state.tab === "home") screen.innerHTML = homeView();
    if (state.tab === "chats") screen.innerHTML = state.chat ? savedChatView() : chatsView();
    if (state.tab === "explore") screen.innerHTML = exploreView();
    if (state.tab === "words") screen.innerHTML = state.detail ? detailView(state.detail) : wordsView();
    if (state.tab === "study") screen.innerHTML = studyView();
    paintHint();
  }

  function paintHint() {
    root.querySelectorAll(".dm-pulse").forEach((e) => e.classList.remove("dm-pulse"));
    const h = nextHint();
    if (h === "word" && state.tab === "explore") root.querySelectorAll(".dm-word:not(.is-saved)").forEach((e) => e.classList.add("dm-pulse"));
    if (h === "save") sheet.querySelector("[data-save]")?.classList.add("dm-pulse");
    if (h === "tab-words") (state.tab === "words" ? root.querySelector(".dm-card[data-fresh]") : root.querySelector('[data-tab="words"]'))?.classList.add("dm-pulse");
    if (h === "tab-study") (state.tab === "study" ? root.querySelector("[data-start]") : root.querySelector('[data-tab="study"]'))?.classList.add("dm-pulse");
  }

  const header = (title, extra = "") => `<header class="dm-head"><h3>${title}</h3>${extra}</header>`;

  function exploreView() {
    const body = STORY.map((part) => {
      if (typeof part === "string") return esc(part);
      const w = part[0];
      const saved = state.saved.includes(w);
      return `<button type="button" class="dm-word${saved ? " is-saved" : ""}" data-word="${esc(w)}">${esc(w)}</button>`;
    }).join("");
    return `${header(T.explore)}
      <p class="dm-help">${T.howRead}</p>
      <article class="dm-panel dm-read">
        <p class="dm-kicker">${T.todays}</p>
        <h4>The Last Seat</h4>
        <p class="dm-meta"><span class="dm-level">A2</span>${T.meta}</p>
        <p class="dm-story" lang="en">${body}</p>
      </article>`;
  }

  function homeView() {
    const n = due().length;
    const done = state.done.review;
    return `${header(T.hello)}
      <article class="dm-panel dm-today">
        <div class="dm-ring${done ? " is-full" : ""}"><span>${done ? "100%" : "0%"}</span></div>
        <div><p class="dm-kicker">${T.homeToday}</p><p class="dm-big">${T.homeDue(done ? 0 : n)}</p><p class="dm-help">${T.reviewSub}</p></div>
        <button type="button" class="dm-btn" data-home-start>${ICONS.play}${T.startReview}</button>
      </article>
      <p class="dm-help dm-tip">${T.homeTip}</p>`;
  }

  function chatsView() {
    const row = (ava, name, sub, attrs, extra = "") =>
      `<button type="button" class="dm-chat" ${attrs}><i class="dm-ava ${ava}">${ICONS[ava.replace("dm-ava-", "chat_").replace("chat_saved", "bookmark")]}</i><span><b>${esc(name)}</b><small>${esc(sub)}</small></span>${extra}</button>`;
    return `${header(T.chats)}
      <div class="dm-panel dm-chats">
        ${row("dm-ava-saved", T.savedTitle, T.savedSub, "data-chat-saved", state.inbox.length ? `<em class="dm-pin">${state.inbox.length}</em>` : "")}
        ${row("dm-ava-toby", "Toby", T.tobySub, "data-chat-app")}
        ${T.chatModes.map(([n, s], i) => row(`dm-ava-${i}`, n, s, "data-chat-app")).join("")}
      </div>`;
  }

  function savedChatView() {
    const items = ["commute"];
    return `<header class="dm-head"><button type="button" class="dm-icon" data-chat-back aria-label="${T.back}">${ICONS.back}</button><h3>${T.savedTitle}</h3></header>
      <p class="dm-help dm-sys">${T.savedIntro}</p>
      ${items.map((w) => {
        const kept = !state.inbox.includes(w);
        return `<div class="dm-bubble"><p lang="en">${esc(w)}</p><small>${kept ? T.carded : T.expires}</small>
          <button type="button" class="dm-chip${kept ? " is-saved" : ""}" data-flashcard="${esc(w)}" ${kept ? "disabled" : ""}>${kept ? ICONS.check + T.carded : ICONS.plus + T.flashcard}</button></div>`;
      }).join("")}`;
  }

  function metaLine(w, info) {
    const st = info.stage || "new";
    const dueTxt = info.due === false ? T.dueIn(info.dueIn[LANG]) : T.dueNow;
    return `<p class="dm-status"><i class="dm-dot dm-${st}"></i>${T[st]}<span>${dueTxt}</span><span>${T.addedToday}</span></p>`;
  }

  function wordsView() {
    const items = list();
    return `${header(T.words)}
      <p class="dm-help">${T.wordsCount(items.length)}</p>
      <div class="dm-list">
      ${items.map(({ w, fresh }) => {
        const info = WORDS[w];
        return `<button type="button" class="dm-card" data-open="${esc(w)}"${fresh ? " data-fresh" : ""}>
          <span class="dm-card-top"><b lang="en">${esc(w)}</b>${fresh ? `<em>${T.justAdded}</em>` : ""}</span>
          <span class="dm-sent" lang="en">${underline(info.sentence, w)}</span>
          ${metaLine(w, info)}
        </button>`;
      }).join("")}
      </div>`;
  }

  function detailView(w) {
    const info = WORDS[w];
    const st = info.stage || "new";
    return `<header class="dm-head"><button type="button" class="dm-icon" data-back aria-label="${T.back}">${ICONS.back}</button><h3 lang="en">${esc(w)}</h3></header>
      <article class="dm-panel dm-detail">
        <p class="dm-ipa" lang="en">${info.ipa} · ${info.pos}</p>
        <p class="dm-label">${T.meaning}</p>
        <p class="dm-meaning">${esc(info.m[LANG])}</p>
        <p class="dm-label">${T.example}</p>
        <p class="dm-quote" lang="en">${underline(info.sentence, w)}</p>
        <div class="dm-facts">
          <span><small>${T.stage}</small><b><i class="dm-dot dm-${st}"></i>${T[st]}</b></span>
          <span><small>${T.next}</small><b>${info.due === false ? T.dueIn(info.dueIn[LANG]) : T.unitsNow}</b></span>
        </div>
      </article>`;
  }

  function studyView() {
    const r = state.review;
    if (!r) {
      const n = due().length;
      return `${header(T.study)}
        <article class="dm-panel dm-today">
          <div class="dm-ring"><span>0%</span></div>
          <div><p class="dm-kicker">${T.study}</p><p class="dm-big">${T.reviewTitle(n)}</p><p class="dm-help">${T.reviewSub}</p></div>
          <button type="button" class="dm-btn" data-start>${ICONS.play}${T.startReview}</button>
        </article>`;
    }
    if (r.i >= r.queue.length) {
      return `${header(T.study)}
        <article class="dm-panel dm-done">
          <span class="dm-tick">${ICONS.check}</span>
          <p class="dm-big">${T.done}</p>
          <p class="dm-help">${T.doneSub}</p>
          <ul>${r.queue.map((w, k) => `<li><b lang="en">${esc(w)}</b><span>${T.comesBack(T.gaps[r.rated[k]])}</span></li>`).join("")}</ul>
          <button type="button" class="dm-btn dm-btn-ghost" data-restart>${T.again}</button>
        </article>`;
    }
    const w = r.queue[r.i];
    const info = WORDS[w];
    const gap = esc(info.gap).replace("____", r.shown ? `<u>${esc(w === "give up" ? "gave up" : w)}</u>` : '<span class="dm-blank"></span>');
    return `${header(T.study, `<span class="dm-count">${T.of(r.i + 1, r.queue.length)}</span>`)}
      <div class="dm-progress"><i style="width:${(r.i / r.queue.length) * 100}%"></i></div>
      <article class="dm-panel dm-flash">
        <p class="dm-kicker">${T.fill}</p>
        <p class="dm-gap" lang="en">${gap}</p>
        <p class="dm-hint"><small>${T.hint}</small> ${esc(info.m[LANG])}</p>
        ${r.shown
          ? `<div class="dm-rates">${T.rates.map((x, k) => `<button type="button" data-rate="${k}"><b>${x}</b><small>${T.gaps[k]}</small></button>`).join("")}</div>`
          : `<button type="button" class="dm-btn" data-show>${T.show}</button>`}
      </article>`;
  }

  function openSheet(w) {
    state.open = w;
    const info = WORDS[w];
    const saved = state.saved.includes(w);
    sheet.innerHTML = `
      <div class="dm-grab"></div>
      <p class="dm-sheet-word"><b lang="en">${esc(w)}</b><span lang="en">${info.ipa}</span></p>
      <p class="dm-meaning">${esc(info.m[LANG])}</p>
      <p class="dm-quote" lang="en">${underline(info.sentence, w)}</p>
      <div class="dm-sheet-row">
        <button type="button" class="dm-btn${saved ? " is-saved" : ""}" data-save ${saved ? "disabled" : ""}>${saved ? ICONS.check + T.saved : ICONS.plus + T.save}</button>
        <button type="button" class="dm-btn dm-btn-ghost" data-close>${T.close}</button>
      </div>`;
    sheet.hidden = false;
    requestAnimationFrame(() => sheet.classList.add("is-open"));
    sheet.setAttribute("aria-label", w);
    paintHint();
    sheet.querySelector(saved ? "[data-close]" : "[data-save]").focus({ preventScroll: true });
  }

  function closeSheet() {
    const w = state.open;
    state.open = null;
    sheet.classList.remove("is-open");
    sheet.hidden = true;
    paintHint();
    if (w) screen.querySelector(`[data-word="${CSS.escape(w)}"]`)?.focus({ preventScroll: true });
  }

  let toastTimer;
  function say(msg) {
    toast.textContent = msg;
    toast.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-on"), 2200);
  }

  root.addEventListener("click", (e) => {
    const t = e.target.closest("button");
    if (!t || !root.contains(t)) return;
    if (t.dataset.tab) {
      closeSheet();
      toast.classList.remove("is-on");
      state.tab = t.dataset.tab;
      state.detail = null;
      state.chat = null;
      if (state.tab === "study" && state.review && state.review.i >= state.review.queue.length) state.review = null;
      render();
      screen.scrollTop = 0;
      return;
    }
    if ("homeStart" in t.dataset) {
      state.tab = "study";
      state.review = due().length ? { queue: due(), i: 0, shown: false, rated: [] } : null;
      render();
      return;
    }
    if ("chatSaved" in t.dataset) { state.chat = "saved"; render(); screen.scrollTop = 0; return; }
    if ("chatBack" in t.dataset) { state.chat = null; render(); return; }
    if ("chatApp" in t.dataset) return say(T.inApp);
    if (t.dataset.flashcard) {
      const w = t.dataset.flashcard;
      state.inbox = state.inbox.filter((x) => x !== w);
      if (!state.saved.includes(w)) state.saved.unshift(w);
      say(T.carded);
      render();
      return;
    }
    if (t.dataset.word) return openSheet(t.dataset.word);
    if ("close" in t.dataset) return closeSheet();
    if ("save" in t.dataset && state.open && !state.saved.includes(state.open)) {
      state.saved.unshift(state.open);
      say(T.savedToast(state.open));
      mark("save");
      const w = state.open;
      render();
      openSheet(w);
      setTimeout(closeSheet, 700);
      return;
    }
    if (t.dataset.open) {
      state.detail = t.dataset.open;
      mark("card");
      render();
      screen.scrollTop = 0;
      return;
    }
    if ("back" in t.dataset) { state.detail = null; render(); return; }
    if ("start" in t.dataset || "restart" in t.dataset) {
      state.review = { queue: due(), i: 0, shown: false, rated: [] };
      render();
      return;
    }
    if ("show" in t.dataset) { state.review.shown = true; render(); screen.querySelector("[data-rate='2']")?.focus({ preventScroll: true }); return; }
    if (t.dataset.rate) {
      const r = state.review;
      r.rated[r.i] = +t.dataset.rate;
      r.i += 1;
      r.shown = false;
      if (r.i >= r.queue.length) mark("review");
      render();
      screen.querySelector("[data-show], [data-restart]")?.focus({ preventScroll: true });
    }
  });

  root.addEventListener("keydown", (e) => { if (e.key === "Escape" && state.open) closeSheet(); });

  document.querySelectorAll("[data-demo-reset]").forEach((b) =>
    b.addEventListener("click", () => {
      Object.assign(state, { tab: "explore", saved: [], open: null, detail: null, review: null, chat: null, inbox: ["commute"], done: { save: false, card: false, review: false } });
      steps.forEach((s) => s.classList.remove("is-done"));
      closeSheet();
      render();
    }),
  );

  // Full screen: the phone fills the window, like opening the Mini App (Escape or the button closes it).
  const device = root.closest(".demo-device");
  if (device) {
    const fs = document.createElement("button");
    fs.type = "button";
    fs.className = "dm-fs";
    const paint = (on) => {
      fs.innerHTML = on ? ICONS.shrink : ICONS.expand;
      fs.setAttribute("aria-label", on ? T.exitFull : T.fullscreen);
      fs.title = on ? T.exitFull : T.fullscreen;
      fs.setAttribute("aria-pressed", String(on));
    };
    const set = (on) => {
      device.classList.toggle("is-full", on);
      document.documentElement.classList.toggle("dm-locked", on);
      paint(on);
      fs.focus({ preventScroll: true });
    };
    paint(false);
    fs.addEventListener("click", () => set(!device.classList.contains("is-full")));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && device.classList.contains("is-full") && !state.open) set(false); });
    device.append(fs);
  }

  render();
  root.classList.add("is-ready");
}

document.querySelectorAll("[data-demo]").forEach(initDemo);
