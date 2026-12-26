// Anonymous visit statistics for the admin panel (AW-455).
// No cookies, no storage, nothing personal: a random visit id that lives only in this page's
// memory, the page's sections and buttons, time on page and how far it was scrolled.
// Sends are fire-and-forget; if the server isn't there yet, nothing happens.

import { APP_HOST } from "./config.js";
// The production app's address lives in src/config.js. Empty: statistics are off.
const ENDPOINT = APP_HOST ? `${APP_HOST.replace(/\/$/, "")}/api/site/events` : "";

// The page, from its path without the language: "home", "pricing", "gift-learn", "guides-collocations".
const page = (document.body.dataset.path || "").replace(/^(ru|uz)\//, "").replace(/\/+$/, "").replace(/\//g, "-") || "home";
const clean = (s) => String(s).toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40);

// Stable ids: every section gets "<page>-<id or kind>", every button "<what>-<where>".
// Set at load, so they're the same for every visitor as long as the page doesn't change.
const SKIP = new Set(["section", "section-soft", "reveal", "center", "wrap"]);
const sectionId = (s, i) => {
  const label = (s.getAttribute("aria-labelledby") || "").replace(/-title$/, "");
  const own = s.dataset.section || s.id || label || (s.querySelector(".cta") && "final") || [...s.classList].find((c) => !SKIP.has(c));
  return clean(`${page}-${own || `s${i + 1}`}`);
};
const taken = new Set();
const unique = (id) => {
  let out = id;
  for (let n = 2; taken.has(out); n++) out = clean(`${id.slice(0, 37)}-${n}`);
  taken.add(out);
  return out;
};
const sections = [...document.querySelectorAll("main section")];
sections.forEach((s, i) => (s.dataset.track = unique(sectionId(s, i))));

const where = (el) => {
  if (el.closest(".site-header")) return "header";
  if (el.closest(".phone-menu")) return "menu";
  if (el.closest(".site-footer, footer")) return "footer";
  const s = el.closest("section[data-track]");
  return s ? s.dataset.track.replace(`${page}-`, "") : page;
};
const what = (a) => {
  const h = a.getAttribute("href") || "";
  if (/t\.me\/atomic_words_bot\?startapp=/.test(h)) return "app";
  if (/t\.me\/atomic_words_bot/.test(h)) return /start=src_landing/.test(h) ? "start" : "bot";
  if (/t\.me\//.test(h)) return "channel";
  if (h.startsWith("#")) return clean(h.slice(1)) || "anchor";
  if (/#try$/.test(h)) return "try";
  if (/^https?:/.test(h) && !h.includes(location.host)) return "out";
  const path = h.replace(/^.*?atomic-words-site-v2\//, "").replace(/^(ru|uz)\//, "").split(/[?#]/)[0];
  return clean(path.split("/").filter(Boolean)[0] || "home");
};
const buttons = [...document.querySelectorAll("a.btn, button.btn, .header-cta, .socials a, [data-link]")];
for (const b of buttons) if (!b.dataset.track) b.dataset.track = unique(clean(`${what(b)}-${where(b)}`));

if (ENDPOINT) {
  const visit = [...crypto.getRandomValues(new Uint8Array(16))].map((x) => x.toString(16).padStart(2, "0")).join("");
  const start = performance.now();
  let queue = [];
  const send = (events) => {
    // The server takes up to 60 events and 4,000 characters a message.
    for (let i = 0; i < events.length; i += 25) {
      const body = JSON.stringify({ v: 1, visit, events: events.slice(i, i + 25) });
      try {
        if (!(navigator.sendBeacon && navigator.sendBeacon(ENDPOINT, new Blob([body], { type: "text/plain" }))))
          fetch(ENDPOINT, { method: "POST", body, keepalive: true, headers: { "Content-Type": "text/plain" }, credentials: "omit", mode: "no-cors" }).catch(() => {});
      } catch {
        /* never let statistics break the page */
      }
    }
  };

  send([{ type: "view", ref: document.referrer.slice(0, 300), lang: navigator.language, width: innerWidth }]);

  // Time each section spends on screen (at least 40% of it, or of the screen, visible).
  const shown = new Map(); // section -> since (ms), while visible
  const total = new Map(); // section id -> ms
  const sent = new Map();
  const stop = (s, now) => {
    const since = shown.get(s);
    if (since == null) return;
    total.set(s.dataset.track, (total.get(s.dataset.track) || 0) + (now - since));
    shown.set(s, null);
  };
  const io = new IntersectionObserver(
    (entries) => {
      const now = performance.now();
      for (const e of entries) {
        const enough = e.intersectionRatio >= 0.4 || e.intersectionRect.height >= innerHeight * 0.4;
        if (enough && shown.get(e.target) == null && !document.hidden) shown.set(e.target, now);
        else if (!enough) stop(e.target, now);
      }
    },
    { threshold: [0, 0.2, 0.4, 0.6, 1] },
  );
  sections.forEach((s) => io.observe(s));

  let maxScroll = 0;
  const onScroll = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    maxScroll = Math.max(maxScroll, h > 0 ? Math.round((scrollY / h) * 100) : 100);
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  document.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest("[data-track]:not(section)");
      if (b) queue.push({ type: "click", id: b.dataset.track });
    },
    { capture: true },
  );

  let flushedAt = 0;
  const flush = () => {
    const now = performance.now();
    if (now - flushedAt < 300) return; // visibilitychange and pagehide can come together
    flushedAt = now;
    for (const [s, since] of shown) if (since != null) (stop(s, now), shown.set(s, document.hidden ? null : now));
    // Section times and the leave line are running totals (the server keeps the largest), clicks are new ones.
    for (const [id, ms] of total)
      if (sent.get(id) !== Math.round(ms)) (queue.push({ type: "section", id, ms: Math.round(ms) }), sent.set(id, Math.round(ms)));
    queue.push({ type: "leave", ms: Math.round(now - start), scroll: maxScroll });
    send(queue);
    queue = [];
  };
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) flush();
    else {
      const now = performance.now();
      // Back on the page: sections still on screen start timing again.
      for (const s of sections) {
        const r = s.getBoundingClientRect();
        const vis = Math.min(r.bottom, innerHeight) - Math.max(r.top, 0);
        if (vis >= Math.min(r.height * 0.4, innerHeight * 0.4)) shown.set(s, now);
      }
    }
  });
  addEventListener("pagehide", flush);
}
