// Real figures for the home page: the learner counter under the main button and the
// "words saved today" line near the bottom. They come from the app's public worker.
// Until it answers with real numbers, both stay hidden: the site never shows a made-up figure.
//
// Expected answer from GET <PUBLIC_API>/stats (JSON):
//   { "learners": 1234, "wordsSavedToday": 567, "updatedAt": "2026-12-26T10:00:00Z",
//     "avatars": ["https://…/a.jpg", …] }   // avatars: optional, only of learners who agreed
import { SAMPLE_TESTIMONIALS, SHOW_SAMPLES, TESTIMONIALS, VIDEO_TESTIMONIALS } from "./testimonials.js";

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

// Testimonials: real text ones once a language has three, and real videos (1 to 4). Until then the block
// stays hidden (or shows labelled samples, if SHOW_SAMPLES is on).
const QUOTE_TEXT = {
  en: { title: "What learners say", sample: "Sample testimonial", play: "Play the video of", subs: { en: "English", ru: "Russian", uz: "Uzbek" } },
  ru: { title: "Что говорят ученики", sample: "Пример отзыва", play: "Смотреть видео:", subs: { en: "Английский", ru: "Русский", uz: "Узбекский" } },
  uz: { title: "Oʻquvchilar nima deydi", sample: "Namuna sharh", play: "Videoni koʻrish:", subs: { en: "Inglizcha", ru: "Ruscha", uz: "Oʻzbekcha" } },
}[LANG];

function showTestimonials() {
  const box = document.querySelector("[data-testimonials]");
  if (!box) return;
  const ok = (t) => t.name && t.text && t.city;
  const real = (TESTIMONIALS[LANG] || []).filter(ok);
  const videos = VIDEO_TESTIMONIALS.filter((v) => v.name && v.file).slice(0, 4);
  const enough = real.length >= 3;
  const isSample = !enough && !videos.length && SHOW_SAMPLES;
  const list = enough ? real : isSample ? (SAMPLE_TESTIMONIALS[LANG] || []).filter(ok) : [];
  if (!list.length && !videos.length) return;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const at = (f) => `${import.meta.env.BASE_URL}videos/${f}`;
  const who = (t) => esc([t.role, t.city].filter(Boolean).join(" · "));
  const face = (t) =>
    t.photo
      ? `<img src="${esc(t.photo)}" alt="" width="44" height="44" loading="lazy" />`
      : `<span class="quote-ava" aria-hidden="true">${esc(t.name.slice(0, 1))}</span>`;
  // Videos: never autoplay, nothing loads until play; subtitles in the page's language are on by default.
  const video = (v) => `<figure class="quote-video">
        <video controls playsinline preload="none" poster="${at(`${esc(v.file)}.jpg`)}" aria-label="${esc(`${QUOTE_TEXT.play} ${v.name}`)}">
          <source src="${at(`${esc(v.file)}.mp4`)}" type="video/mp4" />
          ${(v.subs || [])
            .map((l) => `<track kind="subtitles" srclang="${l}" label="${QUOTE_TEXT.subs[l] || l}" src="${at(`${esc(v.file)}.${l}.vtt`)}"${l === LANG ? " default" : ""} />`)
            .join("")}
        </video>
        <figcaption><b>${esc(v.name)}</b><small>${who(v)}</small></figcaption>
      </figure>`;
  box.innerHTML = `<h2 class="quotes-title">${QUOTE_TEXT.title}</h2>
    ${videos.length ? `<div class="quotes-videos">${videos.map(video).join("")}</div>` : ""}
    ${list.length
      ? `<div class="quotes-list">${list
          .slice(0, 7)
          .map(
            (t) => `<figure class="quote-card">
        ${isSample ? `<span class="quote-sample">${QUOTE_TEXT.sample}</span>` : ""}
        <blockquote>${esc(t.text)}</blockquote>
        <figcaption>${face(t)}<span><b>${esc(t.name)}</b><small>${who(t)}</small></span></figcaption>
      </figure>`,
          )
          .join("")}</div>`
      : ""}`;
  // Playing one video pauses the others.
  const all = [...box.querySelectorAll("video")];
  all.forEach((v) => v.addEventListener("play", () => all.forEach((o) => o !== v && o.pause())));
  box.hidden = false;
}

showTestimonials();
loadStats();
