// Real figures for the home page: the learner counter under the main button and the
// "words saved today" line near the bottom. They come from the app's public worker.
// Until it answers with real numbers, both stay hidden: the site never shows a made-up figure.
//
// Expected answer from GET <PUBLIC_API>/stats (JSON):
//   { "learners": 1234, "wordsSavedToday": 567, "updatedAt": "2026-12-26T10:00:00Z",
//     "avatars": ["https://…/a.jpg", …] }   // avatars: optional, only of learners who agreed
import { TESTIMONIALS } from "./testimonials.js";

export const PUBLIC_API = "https://atomic-words-public.bekhruzshofficial.workers.dev";

const LANG = ["ru", "uz"].includes(document.documentElement.lang) ? document.documentElement.lang : "en";

function plural(n, one, few, many) {
  const a = n % 10, b = n % 100;
  if (a === 1 && b !== 11) return one;
  if (a >= 2 && a <= 4 && (b < 12 || b > 14)) return few;
  return many;
}

const fmt = (n) => new Intl.NumberFormat(LANG === "en" ? "en-US" : "ru-RU").format(n).replace(/\s/g, "\u00a0");

const TEXT = {
  en: {
    learners: (n) => `Join <b>${fmt(n)}</b> ${n === 1 ? "learner" : "learners"} already in Atomic Words`,
    today: (n) => `<b>${fmt(n)}</b> ${n === 1 ? "word" : "words"} saved today`,
  },
  ru: {
    learners: (n) => `Уже <b>${fmt(n)}</b> ${plural(n, "ученик", "ученика", "учеников")} в Atomic Words`,
    today: (n) => `Сегодня сохранено <b>${fmt(n)}</b> ${plural(n, "слово", "слова", "слов")}`,
  },
  uz: {
    learners: (n) => `Atomic Wordsʼda allaqachon <b>${fmt(n)}</b> nafar oʻquvchi`,
    today: (n) => `Bugun <b>${fmt(n)}</b> ta soʻz saqlandi`,
  },
}[LANG];

const isCount = (n) => Number.isInteger(n) && n > 0;

async function loadStats() {
  const slots = document.querySelectorAll("[data-stat]");
  if (!slots.length) return;
  let data;
  try {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 5000);
    const res = await fetch(`${PUBLIC_API}/stats`, { signal: ctl.signal });
    clearTimeout(timer);
    if (!res.ok) return;
    data = await res.json();
  } catch {
    return; // no figures: everything stays hidden
  }
  for (const slot of slots) {
    const kind = slot.dataset.stat;
    const n = kind === "learners" ? data?.learners : data?.wordsSavedToday;
    if (!isCount(n)) continue;
    slot.querySelector("[data-stat-text]").innerHTML = TEXT[kind === "learners" ? "learners" : "today"](n);
    const faces = slot.querySelector("[data-stat-faces]");
    if (faces && Array.isArray(data.avatars)) {
      for (const src of data.avatars.filter((s) => typeof s === "string" && s.startsWith("https://")).slice(0, 5)) {
        const img = new Image(36, 36);
        img.src = src;
        img.alt = "";
        img.loading = "lazy";
        faces.append(img);
      }
    }
    slot.hidden = false;
  }
}

// Testimonials: only real ones, and only once there are three for this language.
function showTestimonials() {
  const box = document.querySelector("[data-testimonials]");
  const list = (TESTIMONIALS[LANG] || []).filter((t) => t.name && t.text && t.city);
  if (!box || list.length < 3) return;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  box.innerHTML = list
    .slice(0, 3)
    .map(
      (t) => `<figure class="quote-card">
        <blockquote>${esc(t.text)}</blockquote>
        <figcaption>${t.photo ? `<img src="${esc(t.photo)}" alt="" width="44" height="44" loading="lazy" />` : ""}<span><b>${esc(t.name)}</b><small>${esc(t.city)}</small></span></figcaption>
      </figure>`,
    )
    .join("");
  box.hidden = false;
}

showTestimonials();
loadStats();
