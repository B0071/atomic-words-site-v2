// "For developers" (Integrations) page: why connect Atomic Words, how it works, and the request form.
// Put into developers/ (each language) at build time (vite.config.js: <div data-integrations></div>).
// Only what the app does today; no API or docs are promised. The form posts to the app
// (POST /api/site/partner-request, see src/partner-form.js); the field names match the app's.

const BOT = "https://t.me/atomic_words_bot?start=src_landing";
const ext = 'target="_blank" rel="noopener"';

const T = {
  en: {
    eyebrow: "For developers",
    h1: 'Put Atomic Words <span class="mark" data-mark="highlight" data-hl="yellow">inside your platform</span>.',
    lead: "For schools, learning centres and companies that want word learning in their own app, CRM or LMS, without building it from scratch.",
    toForm: "Tell us what you need",
    readyEyebrow: "Ready today, no integration needed",
    readyTitle: "Teacher mode",
    readyLead: "Schools and learning centres can start with teacher mode in the app right now, with nothing to connect.",
    ready: [
      ["Make a class", "Open the app and choose Teacher mode in the menu."],
      ["Invite your students", "Share the class invite link. Students join from Telegram."],
      ["Give words as homework", "Students add the homework words in one tap and review them as usual. The bot reminds them the day before it's due."],
      ["Follow progress", "See each student's progress on the homework words and when they last studied. Nothing else is shared."],
    ],
    readyBtn: "Open Teacher mode in Telegram",
    customTitle: "Need it inside your own system?",
    customLead: "For a CRM, LMS or school system, integrations are set up case by case. Tell us what you use and we'll discuss what fits.",
    whyTitle: "Why connect instead of building it",
    why: [
      ["Spaced review that already works", "Deciding which words each learner should review, when and how many is the hard part. Atomic Words does it for every word, every day."],
      ["Word cards with context", "Each word keeps the sentence it came from and its meaning. Menus, hints and explanations are in Uzbek, Russian and English."],
      ["Where learners already are", "Learners study in the Telegram bot and the Mini App, on any phone or computer. Nothing to install, no new account."],
      ["Progress you can see", "In teacher mode you see each student's progress on their homework words and when they last studied."],
    ],
    howTitle: "How integrations work",
    how: [
      ["Tell us what you have", "Your platform, what you'd like to connect and roughly how many learners."],
      ["We talk it through", "Integrations are set up case by case. We'll look at what fits your system and what's possible today."],
      ["We agree on the setup", "Together we settle what goes where, then set it up and test it with you."],
    ],
    formTitle: "Integration request",
    formLead: "A few details help us answer properly. Fields marked * are needed; give an email or a Telegram username so we can reply.",
    f: {
      name: "Your name", company: "Company or school", role: "Your role", email: "Email", telegram: "Telegram username",
      connect: "What do you want to connect?", learners: "Number of learners", timeline: "Timeline", details: "Details",
      detailsHint: "Your platform, what learners should do and anything else we should know.",
      tgHint: "For example @yourname",
    },
    connects: { crm: "CRM", lms: "LMS", school: "School system", other: "Other" },
    learners: ["Fewer than 50", "50–200", "200–1,000", "More than 1,000", "Not sure yet"],
    timelines: ["As soon as possible", "In the next 3 months", "Later this year", "Just exploring"],
    choose: "Choose…",
    send: "Send request",
    sending: "Sending…",
    needReply: "Add an email or a Telegram username so we can reply.",
    thanksTitle: "Thank you, your request is in.",
    thanks: "We read every request and will reply by email or Telegram.",
    err400: "Something in the form is missing or too long. Check the fields marked * and try again.",
    err429: "Too many requests from here just now. Please wait a few minutes and try again.",
    errOther: "Something went wrong on our side.",
    failTitle: "We couldn't send the form just now.",
    fail: "Please write to us on Telegram instead, and we'll pick it up from there.",
    failBtn: "Write on Telegram",
    back: "Back to the form",
    privacy: "We use these details only to answer your request.",
  },
  ru: {
    eyebrow: "Разработчикам",
    h1: 'Atomic Words <span class="mark" data-mark="highlight" data-hl="yellow">внутри вашей платформы</span>.',
    lead: "Для школ, учебных центров и компаний, которым нужно изучение слов в своём приложении, CRM или LMS без разработки с нуля.",
    toForm: "Расскажите, что нужно",
    readyEyebrow: "Готово уже сегодня, без интеграции",
    readyTitle: "Режим учителя",
    readyLead: "Школы и учебные центры могут начать с режима учителя в приложении прямо сейчас, ничего не подключая.",
    ready: [
      ["Создайте класс", "Откройте приложение и выберите в меню «Режим учителя»."],
      ["Пригласите учеников", "Отправьте ссылку-приглашение в класс. Ученики присоединяются из Telegram."],
      ["Задавайте слова на дом", "Ученики добавляют слова из задания одним касанием и повторяют их как обычно. Бот напомнит им за день до срока."],
      ["Следите за прогрессом", "Видно, как каждый ученик продвигается по словам из заданий и когда занимался в последний раз. Больше ничего."],
    ],
    readyBtn: "Открыть режим учителя в Telegram",
    customTitle: "Нужно внутри вашей системы?",
    customLead: "Для CRM, LMS или школьной системы интеграции настраиваются индивидуально. Расскажите, чем вы пользуетесь, и обсудим, что подойдёт.",
    whyTitle: "Почему подключить, а не делать самим",
    why: [
      ["Интервальное повторение, которое уже работает", "Самое сложное — решить, какие слова, когда и сколько повторять каждому ученику. Atomic Words делает это для каждого слова каждый день."],
      ["Карточки слов с контекстом", "Каждое слово хранит предложение, из которого оно взято, и его значение. Меню, подсказки и объяснения — на узбекском, русском и английском."],
      ["Там, где ученики уже есть", "Ученики занимаются в Telegram-боте и Mini App на любом телефоне или компьютере. Ничего не нужно устанавливать, новый аккаунт не нужен."],
      ["Прогресс, который видно", "В режиме учителя видно, как каждый ученик продвигается по словам из домашних заданий и когда он занимался в последний раз."],
    ],
    howTitle: "Как устроены интеграции",
    how: [
      ["Расскажите, что у вас есть", "Ваша платформа, что вы хотите подключить и примерно сколько учеников."],
      ["Обсудим", "Интеграции настраиваются индивидуально. Посмотрим, что подходит вашей системе и что возможно уже сейчас."],
      ["Договоримся о схеме", "Вместе решим, что и куда передаётся, затем настроим и проверим вместе с вами."],
    ],
    formTitle: "Заявка на интеграцию",
    formLead: "Несколько деталей помогут ответить по делу. Поля со * обязательны; укажите email или имя пользователя в Telegram, чтобы мы могли ответить.",
    f: {
      name: "Ваше имя", company: "Компания или школа", role: "Ваша должность", email: "Email", telegram: "Имя пользователя в Telegram",
      connect: "Что хотите подключить?", learners: "Число учеников", timeline: "Сроки", details: "Подробности",
      detailsHint: "Ваша платформа, что должны делать ученики и всё, что нам стоит знать.",
      tgHint: "Например, @yourname",
    },
    connects: { crm: "CRM", lms: "LMS", school: "Школьная система", other: "Другое" },
    learners: ["Меньше 50", "50–200", "200–1 000", "Больше 1 000", "Пока не знаю"],
    timelines: ["Как можно скорее", "В ближайшие 3 месяца", "Позже в этом году", "Пока присматриваемся"],
    choose: "Выберите…",
    send: "Отправить заявку",
    sending: "Отправляем…",
    needReply: "Укажите email или имя пользователя в Telegram, чтобы мы могли ответить.",
    thanksTitle: "Спасибо, заявка получена.",
    thanks: "Мы читаем каждую заявку и ответим по email или в Telegram.",
    err400: "В форме чего-то не хватает или текст слишком длинный. Проверьте поля со * и попробуйте ещё раз.",
    err429: "Слишком много заявок отсюда за короткое время. Подождите несколько минут и попробуйте снова.",
    errOther: "Что-то пошло не так на нашей стороне.",
    failTitle: "Сейчас не получилось отправить форму.",
    fail: "Напишите нам, пожалуйста, в Telegram — продолжим там.",
    failBtn: "Написать в Telegram",
    back: "Вернуться к форме",
    privacy: "Эти данные нужны только для ответа на вашу заявку.",
  },
  uz: {
    eyebrow: "Dasturchilar uchun",
    h1: 'Atomic Words <span class="mark" data-mark="highlight" data-hl="yellow">platformangiz ichida</span>.',
    lead: "Soʻz oʻrganishni oʻz ilovasi, CRM yoki LMS tizimida noldan yaratmasdan ishlatmoqchi boʻlgan maktablar, oʻquv markazlari va kompaniyalar uchun.",
    toForm: "Nima kerakligini yozing",
    readyEyebrow: "Bugunoq tayyor, integratsiyasiz",
    readyTitle: "Oʻqituvchi rejimi",
    readyLead: "Maktablar va oʻquv markazlari hech narsa ulamasdan, hoziroq ilovadagi oʻqituvchi rejimidan boshlashi mumkin.",
    ready: [
      ["Sinf yarating", "Ilovani oching va menyudan «Oʻqituvchi rejimi»ni tanlang."],
      ["Oʻquvchilarni taklif qiling", "Sinfga taklif havolasini yuboring. Oʻquvchilar Telegram orqali qoʻshiladi."],
      ["Soʻzlarni uyga vazifa qilib bering", "Oʻquvchilar vazifa soʻzlarini bir bosishda qoʻshib, odatdagidek takrorlaydi. Muddatdan bir kun oldin bot eslatadi."],
      ["Natijani kuzating", "Har bir oʻquvchining vazifa soʻzlari boʻyicha natijasi va oxirgi marta qachon oʻqigani koʻrinadi. Boshqa hech narsa emas."],
    ],
    readyBtn: "Oʻqituvchi rejimini Telegramʼda ochish",
    customTitle: "Oʻz tizimingiz ichida kerakmi?",
    customLead: "CRM, LMS yoki maktab tizimi uchun integratsiyalar har bir holat uchun alohida sozlanadi. Nimadan foydalanishingizni yozing, mosini birga muhokama qilamiz.",
    whyTitle: "Nega oʻzingiz yaratish emas, ulash kerak",
    why: [
      ["Allaqachon ishlayotgan intervalli takrorlash", "Eng qiyini — har bir oʻquvchi qaysi soʻzlarni, qachon va qancha takrorlashini hal qilish. Atomic Words buni har bir soʻz uchun har kuni qiladi."],
      ["Kontekstli soʻz kartochkalari", "Har bir soʻz olingan gapi va maʼnosi bilan saqlanadi. Menyular, maslahatlar va izohlar oʻzbek, rus va ingliz tillarida."],
      ["Oʻquvchilar allaqachon boʻlgan joyda", "Oʻquvchilar Telegram bot va Mini Appʼda istalgan telefon yoki kompyuterda oʻqiydi. Hech narsa oʻrnatish va yangi akkaunt ochish shart emas."],
      ["Koʻrinadigan natijalar", "Oʻqituvchi rejimida har bir oʻquvchining uy vazifasi soʻzlari boʻyicha natijasi va oxirgi marta qachon oʻqigani koʻrinadi."],
    ],
    howTitle: "Integratsiyalar qanday ishlaydi",
    how: [
      ["Sizda nima borligini yozing", "Platformangiz, nimani ulamoqchisiz va taxminan nechta oʻquvchi."],
      ["Muhokama qilamiz", "Integratsiyalar har bir holat uchun alohida sozlanadi. Tizimingizga nima mos kelishi va hozir nima mumkinligini koʻrib chiqamiz."],
      ["Sxemani kelishamiz", "Nima qayerga borishini birga hal qilamiz, keyin sozlab, siz bilan birga tekshiramiz."],
    ],
    formTitle: "Integratsiya soʻrovi",
    formLead: "Bir nechta maʼlumot toʻgʻri javob berishimizga yordam beradi. * belgili maydonlar majburiy; javob berishimiz uchun email yoki Telegram foydalanuvchi nomini kiriting.",
    f: {
      name: "Ismingiz", company: "Kompaniya yoki maktab", role: "Lavozimingiz", email: "Email", telegram: "Telegram foydalanuvchi nomi",
      connect: "Nimani ulamoqchisiz?", learners: "Oʻquvchilar soni", timeline: "Muddat", details: "Tafsilotlar",
      detailsHint: "Platformangiz, oʻquvchilar nima qilishi kerak va biz bilishimiz kerak boʻlgan boshqa narsalar.",
      tgHint: "Masalan, @yourname",
    },
    connects: { crm: "CRM", lms: "LMS", school: "Maktab tizimi", other: "Boshqa" },
    learners: ["50 tadan kam", "50–200", "200–1 000", "1 000 dan koʻp", "Hali bilmayman"],
    timelines: ["Imkon qadar tez", "Keyingi 3 oy ichida", "Shu yil oxirroqda", "Hozircha oʻrganyapmiz"],
    choose: "Tanlang…",
    send: "Soʻrov yuborish",
    sending: "Yuborilmoqda…",
    needReply: "Javob berishimiz uchun email yoki Telegram foydalanuvchi nomini kiriting.",
    thanksTitle: "Rahmat, soʻrovingiz qabul qilindi.",
    thanks: "Har bir soʻrovni oʻqiymiz va email yoki Telegram orqali javob beramiz.",
    err400: "Formada nimadir yetishmayapti yoki matn juda uzun. * belgili maydonlarni tekshirib, qayta urinib koʻring.",
    err429: "Qisqa vaqt ichida bu yerdan juda koʻp soʻrov yuborildi. Bir necha daqiqa kutib, qayta urinib koʻring.",
    errOther: "Bizning tomonda nimadir xato ketdi.",
    failTitle: "Hozir formani yuborib boʻlmadi.",
    fail: "Iltimos, bizga Telegramʼda yozing, u yerda davom ettiramiz.",
    failBtn: "Telegramʼda yozish",
    back: "Formaga qaytish",
    privacy: "Bu maʼlumotlar faqat soʻrovingizga javob berish uchun ishlatiladi.",
  },
};

const ICONS = [
  '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
  '<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M8 10h8M8 14h5"/>',
  '<path d="M21.4 4.2 2.9 11.3c-1.2.5-1.2 1.2-.2 1.5l4.7 1.5 1.8 5.6c.2.6.1.9.8.9.5 0 .7-.2 1-.5l2.3-2.2 4.8 3.5c.9.5 1.5.2 1.7-.8l3.1-14.7c.3-1.3-.5-1.9-1.5-1.4z"/>',
  '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
];
const svg = (p) =>
  `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const esc = (s) => s.replace(/"/g, "&quot;");

export function integrationsHtml(lang) {
  const t = T[lang] ?? T.en;
  const f = t.f;
  const field = (id, label, input, { req = false, hint = "" } = {}) =>
    `<div class="pf-field pf-${id}"><label for="pf-${id}">${label}${req ? ' <span aria-hidden="true">*</span>' : ""}</label>${input}${hint ? `<small id="pf-${id}-hint">${hint}</small>` : ""}</div>`;
  const text = (id, { type = "text", req = false, auto = "", hint = "" } = {}) =>
    field(id, f[id], `<input id="pf-${id}" name="${id}" type="${type}" maxlength="200"${req ? " required" : ""}${auto ? ` autocomplete="${auto}"` : ""}${hint ? ` placeholder="${esc(hint)}"` : ""} />`, { req });
  const select = (id, options) =>
    field(id, f[id], `<select id="pf-${id}" name="${id}"><option value="">${t.choose}</option>${options.map(([v, l]) => `<option value="${esc(v)}">${l}</option>`).join("")}</select>`);
  return `<section class="page-hero dev-hero">
        <div class="wrap center">
          <span class="eyebrow">${t.eyebrow}</span>
          <h1>${t.h1}</h1>
          <p class="lead">${t.lead}</p>
          <div class="btn-row"><a class="btn btn-primary btn-lg" href="#teachers">${t.readyTitle} ↓</a><a class="btn btn-ghost btn-lg" href="#request">${t.toForm} ↓</a></div>
        </div>
      </section>
      <section class="section" id="teachers" data-section="teachers" aria-labelledby="dev-ready">
        <div class="wrap dev-narrow">
          <span class="eyebrow">${t.readyEyebrow}</span>
          <h2 id="dev-ready">${t.readyTitle}</h2>
          <p class="dev-form-lead">${t.readyLead}</p>
          <ol class="dev-steps">${t.ready.map(([h, p], i) => `<li><span class="step-n">${i + 1}</span><div><b>${h}</b><p>${p}</p></div></li>`).join("")}</ol>
          <div class="btn-row dev-ready-btn"><a class="btn btn-primary btn-lg" href="${BOT}" ${ext}>${t.readyBtn}</a></div>
        </div>
      </section>
      <section class="section section-soft dev-custom" data-section="custom" aria-labelledby="dev-custom">
        <div class="wrap center">
          <h2 id="dev-custom">${t.customTitle}</h2>
          <p class="lead">${t.customLead}</p>
        </div>
      </section>
      <section class="section" data-section="why" aria-labelledby="dev-why">
        <div class="wrap">
          <div class="section-head center"><h2 id="dev-why">${t.whyTitle}</h2></div>
          <div class="grid dev-why">${t.why
            .map(([h, p], i) => `<article class="card"><span class="icon">${svg(ICONS[i])}</span><h3>${h}</h3><p>${p}</p></article>`)
            .join("")}</div>
        </div>
      </section>
      <section class="section section-soft" data-section="how" aria-labelledby="dev-how">
        <div class="wrap dev-narrow">
          <h2 id="dev-how">${t.howTitle}</h2>
          <ol class="dev-steps">${t.how.map(([h, p], i) => `<li><span class="step-n">${i + 1}</span><div><b>${h}</b><p>${p}</p></div></li>`).join("")}</ol>
        </div>
      </section>
      <section class="section" id="request" data-section="request" aria-labelledby="dev-form">
        <div class="wrap dev-narrow">
          <h2 id="dev-form">${t.formTitle}</h2>
          <p class="dev-form-lead">${t.formLead}</p>
          <form class="partner-form" novalidate data-msg-sending="${esc(t.sending)}" data-msg-send="${esc(t.send)}" data-msg-reply="${esc(t.needReply)}" data-err-400="${esc(t.err400)}" data-err-429="${esc(t.err429)}" data-err-other="${esc(t.errOther)}">
            <div class="pf-grid">
              ${text("name", { req: true, auto: "name" })}
              ${text("company", { auto: "organization" })}
              ${text("role", { auto: "organization-title" })}
              ${select("connect", Object.entries(t.connects))}
              ${text("email", { type: "email", auto: "email" })}
              ${text("telegram", { hint: f.tgHint })}
              ${select("learners", t.learners.map((l) => [l, l]))}
              ${select("timeline", t.timelines.map((l) => [l, l]))}
              ${field("details", f.details, `<textarea id="pf-details" name="details" rows="5" maxlength="2000" required aria-describedby="pf-details-hint"></textarea>`, { req: true, hint: f.detailsHint })}
            </div>
            <div class="pf-trap" aria-hidden="true"><label for="pf-website">Website</label><input id="pf-website" name="website" type="text" tabindex="-1" autocomplete="off" /></div>
            <p class="pf-error" role="alert" hidden></p>
            <button class="btn btn-primary btn-lg pf-send" type="submit" data-track="send-request">${t.send}</button>
            <p class="pf-privacy">${t.privacy}</p>
          </form>
          <div class="pf-done" role="status" tabindex="-1" hidden>
            <h3>${t.thanksTitle}</h3>
            <p>${t.thanks}</p>
          </div>
          <div class="pf-failed" role="alert" tabindex="-1" hidden>
            <h3>${t.failTitle}</h3>
            <p class="pf-reason" hidden></p>
            <p>${t.fail}</p>
            <a class="btn btn-ghost btn-lg" href="${BOT}" ${ext} data-track="partner-telegram">${t.failBtn}</a>
            <button class="btn btn-ghost btn-lg pf-back" type="button" hidden>${t.back}</button>
          </div>
        </div>
      </section>`;
}
