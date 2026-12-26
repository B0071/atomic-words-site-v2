// Real figures for the home page: the learner counter under the main button and the
// "words saved today" line near the bottom. They come from the app's public worker.
// Until it answers with real numbers, both stay hidden: the site never shows a made-up figure.
//
// Expected answer from GET <PUBLIC_API>/stats (JSON):
//   { "learners": 1234, "wordsSavedToday": 567, "updatedAt": "2026-12-26T10:00:00Z",
//     "avatars": ["https://…/a.jpg", …] }   // avatars: optional, only of learners who agreed
import { APP_HOST } from "./config.js";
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

// The app's published testimonials (AW-460): GET <APP_HOST>/api/site/testimonials, newest first.
// Each is shown in its own language with a small language tag; videos are Telegram circle videos.
// If the app's address isn't set, the request fails or the list is empty, the block stays hidden.
const LANG_TAG = { en: "EN", ru: "RU", uz: "UZ", de: "DE", ko: "KO" };
const LANG_NAME = {
  en: { en: "English", ru: "Russian", uz: "Uzbek" },
  ru: { en: "Английский", ru: "Русский", uz: "Узбекский" },
  uz: { en: "Inglizcha", ru: "Ruscha", uz: "Oʻzbekcha" },
}[LANG];

async function loadAppTestimonials() {
  if (!APP_HOST) return null;
  const host = APP_HOST.replace(/\/$/, "");
  try {
    const ctl = new AbortController();
    setTimeout(() => ctl.abort(), 8000);
    const res = await fetch(`${host}/api/site/testimonials`, { credentials: "omit", signal: ctl.signal });
    if (!res.ok) return null;
    const list = (await res.json())?.testimonials;
    if (!Array.isArray(list)) return null;
    const video = (v) => (typeof v === "string" && /^\/api\/site\/testimonials\/[\w-]+\/video$/.test(v) ? host + v : null);
    return list
      .filter((t) => t && typeof t.name === "string" && t.name.trim())
      .map((t) => ({ ...t, video: t.kind === "video" ? video(t.video) : null }))
      .filter((t) => (t.kind === "video" ? t.video : typeof t.text === "string" && t.text.trim()));
  } catch {
    return null;
  }
}

function showAppTestimonials(box, list) {
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const code = (l) => (/^[a-z]{2}$/.test(l) ? l : "");
  const tag = (t) => (code(t.lang) ? `<span class="quote-lang" title="${esc(LANG_NAME[t.lang] || t.lang)}">${LANG_TAG[t.lang] || t.lang.toUpperCase()}</span>` : "");
  const meta = (t) => esc([t.level, t.goal].filter(Boolean).join(" · "));
  const videos = list.filter((t) => t.kind === "video").slice(0, 4);
  const texts = list.filter((t) => t.kind !== "video").slice(0, 7);
  const circle = (t) => `<figure class="quote-circle">
        <button class="circle-play" type="button" aria-label="${esc(`${QUOTE_TEXT.play} ${t.name}`)}">
          <video playsinline preload="none" data-src="${esc(t.video)}#t=0.1"${code(t.lang) ? ` lang="${t.lang}"` : ""}></video>
          <span class="circle-icon" aria-hidden="true"></span>
        </button>
        <figcaption><span><b>${esc(t.name)}</b>${tag(t)}</span><small>${meta(t)}</small></figcaption>
      </figure>`;
  const card = (t) => `<figure class="quote-card">
        ${tag(t)}
        <blockquote${code(t.lang) ? ` lang="${t.lang}"` : ""}>${esc(t.text)}</blockquote>
        <figcaption><span class="quote-ava" aria-hidden="true">${esc(t.name.trim().slice(0, 1))}</span><span><b>${esc(t.name)}</b><small>${meta(t)}</small></span></figcaption>
      </figure>`;
  box.innerHTML = `<h2 class="quotes-title">${QUOTE_TEXT.title}</h2>
    ${videos.length ? `<div class="quotes-videos">${videos.map(circle).join("")}</div>` : ""}
    ${texts.length ? `<div class="quotes-list">${texts.map(card).join("")}</div>` : ""}`;

  const buttons = [...box.querySelectorAll(".circle-play")];
  // The first frame loads only when the circle comes near the screen; the video itself only on a tap.
  const near = new IntersectionObserver((entries) => {
    for (const e of entries)
      if (e.isIntersecting) {
        const v = e.target.querySelector("video");
        v.preload = "metadata";
        v.src = v.dataset.src;
        near.unobserve(e.target);
      }
  }, { rootMargin: "200px" });
  buttons.forEach((b) => near.observe(b));
  for (const b of buttons) {
    const v = b.querySelector("video");
    b.addEventListener("click", () => {
      if (!v.src) v.src = v.dataset.src;
      if (v.paused) {
        buttons.forEach((o) => o !== b && o.querySelector("video").pause());
        v.play().catch(() => {});
      } else v.pause();
    });
    v.addEventListener("play", () => b.classList.add("is-playing"));
    v.addEventListener("pause", () => b.classList.remove("is-playing"));
    v.addEventListener("ended", () => (b.classList.remove("is-playing"), (v.currentTime = 0.1)));
  }
  box.hidden = false;
}

async function showTestimonials() {
  const box = document.querySelector("[data-testimonials]");
  if (!box) return;
  const fromApp = await loadAppTestimonials();
  if (fromApp?.length) return showAppTestimonials(box, fromApp);
  showLocalTestimonials(box);
}

// Fallback: testimonials written into src/testimonials.js.
function showLocalTestimonials(box) {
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
