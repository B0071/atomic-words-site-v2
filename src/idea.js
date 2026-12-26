// "Missing something? Ask for it.": invites visitors to suggest a feature. Put in at build time
// (vite.config.js: <div data-idea></div>, on home and features). The Mini App has no link that opens its
// feedback screen from outside Telegram's start parameter yet, so the button opens the bot (landing tag);
// the text names the menu item, as the app labels it.
const BOT = "https://t.me/atomic_words_bot?start=src_landing";

const T = {
  en: {
    eyebrow: "Your idea",
    h: 'Missing something? <span class="mark" data-mark="highlight" data-hl="yellow">Ask for it.</span>',
    p: "If you need a feature the app doesn't have yet, tell us. A real person reads every idea, and a good one can be in the app within days.",
    how: 'In the Mini App, choose <b>Report a bug or idea</b> in the side menu, or just write to the bot.',
    btn: "Suggest an idea",
    small: "Opens the bot in Telegram",
  },
  ru: {
    eyebrow: "Ваша идея",
    h: 'Чего-то не хватает? <span class="mark" data-mark="highlight" data-hl="yellow">Попросите.</span>',
    p: "Если вам нужна функция, которой в приложении пока нет, расскажите нам. Каждую идею читает живой человек, и хорошая может появиться в приложении за считаные дни.",
    how: "В Mini App выберите в боковом меню <b>«Ошибка или идея»</b> или просто напишите боту.",
    btn: "Предложить идею",
    small: "Откроется бот в Telegram",
  },
  uz: {
    eyebrow: "Sizning gʻoyangiz",
    h: 'Nimadir yetishmayaptimi? <span class="mark" data-mark="highlight" data-hl="yellow">Soʻrang.</span>',
    p: "Ilovada hali yoʻq imkoniyat kerak boʻlsa, bizga ayting. Har bir gʻoyani haqiqiy odam oʻqiydi, yaxshisi esa bir necha kun ichida ilovaga qoʻshilishi mumkin.",
    how: "Mini Appʼda yon menyudan <b>«Xato yoki gʻoya yuborish»</b>ni tanlang yoki botga shunchaki yozing.",
    btn: "Gʻoya taklif qilish",
    small: "Telegramʼda bot ochiladi",
  },
};

const icon =
  '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.5 1.1 1.3 1.1 2.2h5c0-.9.4-1.7 1.1-2.2A6 6 0 0 0 12 3z"/></svg>';

export function ideaHtml(lang, where = "home") {
  const t = T[lang] ?? T.en;
  return `<section class="section idea" data-section="idea" aria-labelledby="idea-title">
        <div class="wrap">
          <div class="idea-card">
            <span class="idea-icon">${icon}</span>
            <div class="idea-text">
              <span class="eyebrow">${t.eyebrow}</span>
              <h2 id="idea-title">${t.h}</h2>
              <p>${t.p}</p>
              <p class="idea-how">${t.how}</p>
            </div>
            <a class="btn btn-primary btn-lg idea-btn" href="${BOT}" target="_blank" rel="noopener" data-track="idea-${where}"><span>${t.btn}</span><small>${t.small}</small></a>
          </div>
        </div>
      </section>`;
}
