// Real figures for the home page: the learner counter under the main button and the
// "words saved today" line near the bottom. They come from the app's public worker.
// Until it answers with real numbers, both stay hidden: the site never shows a made-up figure.
//
// Expected answer from GET <PUBLIC_API>/stats (JSON):
//   { "learners": 1234, "wordsSavedToday": 567, "updatedAt": "2026-12-26T10:00:00Z",
//     "avatars": ["https://…/a.jpg", …] }   // avatars: optional, only of learners who agreed
import { SAMPLE_TESTIMONIALS, TESTIMONIALS } from "./testimonials.js";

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

// Testimonials: real ones once a language has three; until then clearly labelled samples.
const QUOTE_TEXT = {
  en: { title: "What learners say", sample: "Sample testimonial" },
  ru: { title: "Что говорят ученики", sample: "Пример отзыва" },
  uz: { title: "Oʻquvchilar nima deydi", sample: "Namuna sharh" },
}[LANG];

function showTestimonials() {
  const box = document.querySelector("[data-testimonials]");
  if (!box) return;
  const ok = (t) => t.name && t.text && t.city;
  const real = (TESTIMONIALS[LANG] || []).filter(ok);
  const isSample = real.length < 3;
  const list = isSample ? (SAMPLE_TESTIMONIALS[LANG] || []).filter(ok) : real;
  if (!list.length) return;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const face = (t) =>
    t.photo
      ? `<img src="${esc(t.photo)}" alt="" width="44" height="44" loading="lazy" />`
      : `<span class="quote-ava" aria-hidden="true">${esc(t.name.slice(0, 1))}</span>`;
  box.innerHTML = `<h2 class="quotes-title">${QUOTE_TEXT.title}</h2>
    <div class="quotes-list">${list
      .slice(0, 7)
      .map(
        (t) => `<figure class="quote-card">
        ${isSample ? `<span class="quote-sample">${QUOTE_TEXT.sample}</span>` : ""}
        <blockquote>${esc(t.text)}</blockquote>
        <figcaption>${face(t)}<span><b>${esc(t.name)}</b><small>${esc([t.role, t.city].filter(Boolean).join(" · "))}</small></span></figcaption>
      </figure>`,
      )
      .join("")}</div>`;
  box.hidden = false;
}

showTestimonials();
loadStats();
