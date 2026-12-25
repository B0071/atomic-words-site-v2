// Small behaviours for every page: the sticky header, the phone menu, scroll reveals,
// the screen tabs and the features page's section bar. The header and footer themselves
// are put into the HTML at build time (vite.config.js), so they work without script.
import "./styles.css";
import "./marks.js";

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

// The features page's section bar and a guide's "On this page" list follow the section in view.
const subLinks = document.querySelectorAll(".subnav a, .toc a");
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

// Language switcher: remember the choice, so a returning visitor gets the same language
// (the script at the top of <head> does the sending). Close the list on an outside click or Escape.
for (const a of document.querySelectorAll("[data-set-lang]"))
  a.addEventListener("click", () => {
    try {
      localStorage.setItem("aw-lang", a.dataset.setLang);
    } catch {}
  });
const langMenu = document.querySelector(".lang-menu");
if (langMenu) {
  document.addEventListener("click", (e) => {
    if (!langMenu.contains(e.target)) langMenu.open = false;
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && langMenu.open) {
      langMenu.open = false;
      langMenu.querySelector("summary").focus();
    }
  });
}
