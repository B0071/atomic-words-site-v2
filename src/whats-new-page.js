// The What's new page (AW-103): the frame, put into the HTML at build time. The releases themselves are read from the
// app when the page opens (src/whats-new.js), so a change in the admin panel shows here with no new build.
import { CHANNEL_URL } from "./site.js";

const TEXT = {
  en: {
    eyebrow: "What's new",
    h1: "New in Atomic Words",
    lead: "Every update of the app, newest first.",
    loading: "Loading the updates…",
    off: "The updates can't be shown right now. Please try again a little later.",
    channel: "News in our Telegram channel",
    more: "Show older updates",
    version: "Version",
    new: "New",
    improved: "Improved",
    fixed: "Fixed",
    noscript: "This list needs JavaScript. The same news is in our Telegram channel.",
  },
  ru: {
    eyebrow: "Что нового",
    h1: "Новое в Atomic Words",
    lead: "Все обновления приложения, сначала самые свежие.",
    loading: "Загружаем обновления…",
    off: "Сейчас обновления показать не получается. Попробуйте чуть позже.",
    channel: "Новости в нашем Telegram-канале",
    more: "Показать более ранние",
    version: "Версия",
    new: "Новое",
    improved: "Улучшено",
    fixed: "Исправлено",
    noscript: "Для этого списка нужен JavaScript. Те же новости есть в нашем Telegram-канале.",
  },
  uz: {
    eyebrow: "Yangiliklar",
    h1: "Atomic Wordsʼdagi yangiliklar",
    lead: "Ilovaning barcha yangilanishlari, eng yangisi birinchi.",
    loading: "Yangilanishlar yuklanmoqda…",
    off: "Hozir yangilanishlarni koʻrsatib boʻlmayapti. Birozdan keyin qayta urinib koʻring.",
    channel: "Telegram kanalimizdagi yangiliklar",
    more: "Oldingi yangilanishlar",
    version: "Versiya",
    new: "Yangi",
    improved: "Yaxshilandi",
    fixed: "Tuzatildi",
    noscript: "Bu roʻyxat uchun JavaScript kerak. Shu yangiliklar Telegram kanalimizda ham bor.",
  },
};

export function whatsNewHtml(lang) {
  const t = TEXT[lang] ?? TEXT.en;
  const words = ["more", "version", "new", "improved", "fixed"].map((k) => `data-${k}="${t[k]}"`).join(" ");
  return `<section class="page-hero">
        <div class="wrap center">
          <span class="eyebrow">${t.eyebrow}</span>
          <h1>${t.h1}</h1>
          <p class="lead">${t.lead}</p>
        </div>
      </section>
      <section class="section news-section">
        <div class="wrap news-wrap" data-news ${words} aria-busy="true">
          <p class="news-note" data-news-loading role="status">${t.loading}</p>
          <div class="news-off" data-news-off hidden>
            <p>${t.off}</p>
            <a class="btn btn-ghost" href="${CHANNEL_URL}" target="_blank" rel="noopener">${t.channel}</a>
          </div>
          <noscript><p class="news-note">${t.noscript}</p></noscript>
        </div>
      </section>`;
}
