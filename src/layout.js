// Shared header, footer and small behaviours for every page:
// the sticky header, the phone menu, scroll reveals and the screen tabs.
import "./styles.css";
import { APP_URL, BOT_URL, CHANNEL_URL, OLD_SITE_URL } from "./links.js";

const BASE = import.meta.env.BASE_URL;
const page = document.body.dataset.page;

const NAV = [
  ["home", "Home", BASE],
  ["features", "Features", `${BASE}features/`],
  ["download", "Download", `${BASE}download/`],
];

const logo = `<img src="${BASE}logo.svg" alt="" width="34" height="18">`;

function header() {
  const links = NAV.map(
    ([key, label, href]) =>
      `<a href="${href}"${key === page ? ' aria-current="page"' : ""}>${label}</a>`,
  ).join("");
  return `
  <header class="site-header">
    <div class="wrap header-row">
      <a class="brand" href="${BASE}" aria-label="Atomic Words home">${logo}<span>Atomic Words</span></a>
      <nav class="header-nav" aria-label="Main">${links}<a href="${CHANNEL_URL}" target="_blank" rel="noopener">Tips</a></nav>
      <div class="header-actions">
        <a class="btn btn-ghost hide-sm" href="${APP_URL}" target="_blank" rel="noopener">Open the Mini App</a>
        <a class="btn btn-primary" href="${BOT_URL}" target="_blank" rel="noopener">Start free</a>
        <button class="menu-btn" type="button" aria-expanded="false" aria-controls="phone-menu" aria-label="Menu">
          <span></span><span></span>
        </button>
      </div>
    </div>
    <nav class="phone-menu" id="phone-menu" aria-label="Main" hidden>
      ${links}
      <a href="${CHANNEL_URL}" target="_blank" rel="noopener">Tips channel</a>
      <a class="btn btn-ghost" href="${APP_URL}" target="_blank" rel="noopener">Open the Mini App</a>
    </nav>
  </header>`;
}

function footer() {
  const col = (title, items) =>
    `<div><h4>${title}</h4>${items.map(([label, href, ext]) => `<a href="${href}"${ext ? ' target="_blank" rel="noopener"' : ""}>${label}</a>`).join("")}</div>`;
  return `
  <footer class="site-footer">
    <div class="wrap footer-grid">
      <div class="footer-brand">
        <a class="brand" href="${BASE}">${logo}<span>Atomic Words</span></a>
        <p>Words you keep, one brick at a time. Lives in Telegram, on every screen you use.</p>
      </div>
      ${col("Product", [["Features", `${BASE}features/`], ["Download", `${BASE}download/`], ["Current site", OLD_SITE_URL, true]])}
      ${col("Open", [["Telegram bot", BOT_URL, true], ["Mini App", APP_URL, true]])}
      ${col("Learn", [["Tips channel", CHANNEL_URL, true], ["Tips on the web", `${OLD_SITE_URL}tips/`, true]])}
    </div>
    <div class="wrap footer-base">
      <span>© ${new Date().getFullYear()} Atomic Words</span>
      <span>Prototype v2 · screens are from the real Mini App with sample words</span>
    </div>
  </footer>`;
}

document.querySelector("[data-header]")?.insertAdjacentHTML("afterbegin", header());
document.querySelector("[data-footer]")?.insertAdjacentHTML("afterbegin", footer());

// Fill in the bot and Mini App links marked in the page.
for (const a of document.querySelectorAll("[data-link]")) {
  a.href = { bot: BOT_URL, app: APP_URL, channel: CHANNEL_URL }[a.dataset.link];
  a.target = "_blank";
  a.rel = "noopener";
}

// The header gains a border and shadow once the page scrolls.
const head = document.querySelector(".site-header");
const onScroll = () => head?.classList.toggle("is-scrolled", window.scrollY > 8);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// Phone menu.
const menuBtn = document.querySelector(".menu-btn");
const menu = document.getElementById("phone-menu");
menuBtn?.addEventListener("click", () => {
  const open = menuBtn.getAttribute("aria-expanded") !== "true";
  menuBtn.setAttribute("aria-expanded", String(open));
  menu.hidden = !open;
});

// Fade blocks up as they scroll into view.
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const reveals = document.querySelectorAll(".reveal");
if (reduce || !("IntersectionObserver" in window)) {
  for (const el of reveals) el.classList.add("is-in");
} else {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
  );
  for (const el of reveals) io.observe(el);
}

// Screen tabs: each tab swaps the screenshot shown in its device frame.
for (const group of document.querySelectorAll("[data-tabs]")) {
  const tabs = group.querySelectorAll("[role=tab]");
  const shots = group.querySelectorAll("[data-shot]");
  const captions = group.querySelectorAll("[data-caption]");
  const select = (key) => {
    for (const t of tabs) t.setAttribute("aria-selected", String(t.dataset.tab === key));
    for (const s of shots) s.classList.toggle("is-on", s.dataset.shot === key);
    for (const c of captions) c.hidden = c.dataset.caption !== key;
  };
  for (const t of tabs) t.addEventListener("click", () => select(t.dataset.tab));
}

// On the features page, the sub-navigation follows the section in view.
const subLinks = document.querySelectorAll(".subnav a");
if (subLinks.length && "IntersectionObserver" in window) {
  const byId = new Map([...subLinks].map((a) => [a.getAttribute("href").slice(1), a]));
  const spy = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        for (const a of subLinks) a.classList.toggle("is-active", a === byId.get(e.target.id));
      }
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );
  for (const id of byId.keys()) {
    const el = document.getElementById(id);
    if (el) spy.observe(el);
  }
}
