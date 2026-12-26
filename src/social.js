// Atomic Words' social accounts: the one place to add or change a link.
// A channel appears (footer icons, the Follow us page) only once its href is filled in.
// Only add links Bekhruz has given.

const ICONS = {
  telegram:
    '<path d="M21.4 4.2 2.9 11.3c-1.2.5-1.2 1.2-.2 1.5l4.7 1.5 1.8 5.6c.2.6.1.9.8.9.5 0 .7-.2 1-.5l2.3-2.2 4.8 3.5c.9.5 1.5.2 1.7-.8l3.1-14.7c.3-1.3-.5-1.9-1.5-1.4zM8.6 14l10-6.3c.5-.3.9-.1.5.2l-8.5 7.7-.3 3.6z" fill="currentColor" stroke="none"/>',
  tips: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.5 1.1 1.3 1.1 2.2h5c0-.9.4-1.7 1.1-2.2A6 6 0 0 0 12 3z"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>',
  x: '<path d="M4 4l16 16M20 4L4 20" stroke-width="2.2"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
  youtube: '<rect x="2" y="5" width="20" height="14" rx="4.5"/><path d="M10 9v6l5-3z" fill="currentColor"/>',
  tiktok: '<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.5 2.6 2.4 4.5 5 5"/>',
};

export const SOCIAL = [
  {
    id: "telegram",
    href: "",
    name: { en: "Telegram channel", ru: "Telegram-канал", uz: "Telegram kanal" },
    about: {
      en: "News about Atomic Words: new features, updates and what's coming next.",
      ru: "Новости Atomic Words: новые функции, обновления и что будет дальше.",
      uz: "Atomic Words yangiliklari: yangi imkoniyatlar, yangilanishlar va keyingi rejalar.",
    },
  },
  {
    id: "tips",
    href: "https://t.me/atomicwordstips",
    name: { en: "Tips channel", ru: "Канал с советами", uz: "Maslahatlar kanali" },
    about: {
      en: "One short tip at a time on learning and keeping English words.",
      ru: "Короткие советы по одному: как учить английские слова и не забывать их.",
      uz: "Ingliz soʻzlarini oʻrganish va unutmaslik haqida bittadan qisqa maslahat.",
    },
  },
  {
    id: "instagram",
    href: "",
    name: { en: "Instagram", ru: "Instagram", uz: "Instagram" },
    about: {
      en: "Words and tips you can read in a few seconds.",
      ru: "Слова и советы, которые читаются за пару секунд.",
      uz: "Bir necha soniyada oʻqiladigan soʻzlar va maslahatlar.",
    },
  },
  {
    id: "x",
    href: "",
    name: { en: "X (Twitter)", ru: "X (Twitter)", uz: "X (Twitter)" },
    about: {
      en: "Short updates and what we're working on.",
      ru: "Короткие новости и над чем мы работаем.",
      uz: "Qisqa yangiliklar va hozir nima ustida ishlayotganimiz.",
    },
  },
  {
    id: "linkedin",
    href: "",
    name: { en: "LinkedIn", ru: "LinkedIn", uz: "LinkedIn" },
    about: {
      en: "Atomic Words for schools, teachers and partners.",
      ru: "Atomic Words для школ, учителей и партнёров.",
      uz: "Maktablar, oʻqituvchilar va hamkorlar uchun Atomic Words.",
    },
  },
  {
    id: "youtube",
    href: "",
    name: { en: "YouTube", ru: "YouTube", uz: "YouTube" },
    about: { en: "Short videos on learning words.", ru: "Короткие видео о том, как учить слова.", uz: "Soʻz oʻrganish haqida qisqa videolar." },
  },
  {
    id: "tiktok",
    href: "",
    name: { en: "TikTok", ru: "TikTok", uz: "TikTok" },
    about: { en: "Quick word tips in video.", ru: "Быстрые советы по словам в видео.", uz: "Soʻzlar boʻyicha tezkor video maslahatlar." },
  },
];

/** The channels that have a link, in order. */
export const liveSocial = () => SOCIAL.filter((s) => s.href);

export const socialIcon = (id, size = 20) =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[id]}</svg>`;
