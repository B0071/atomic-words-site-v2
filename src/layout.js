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
const closeMenu = () => {
  if (!menu || menu.hidden) return;
  menu.hidden = true;
  menuBtn.setAttribute("aria-expanded", "false");
};
menu?.addEventListener("click", (e) => e.target.closest("a") && closeMenu());
document.addEventListener("keydown", (e) => e.key === "Escape" && closeMenu());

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

// A click on the notebook paper (where the pencil cursor shows) leaves a tiny pencil tick that fades.
// Mouse and trackpad only, never with reduced motion, and at most a few on screen at once.
if (!reduce && !document.body.classList.contains("plain") && matchMedia("(hover: hover) and (pointer: fine)").matches) {
  const NS = "http://www.w3.org/2000/svg";
  let live = 0;
  document.addEventListener("click", (e) => {
    if (e.button !== 0 || live >= 6 || !(e.target instanceof Element)) return;
    if (!getComputedStyle(e.target).cursor.includes("pencil")) return;
    if (getSelection()?.toString()) return;
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "pencil-tick");
    svg.setAttribute("viewBox", "0 0 22 14");
    svg.setAttribute("aria-hidden", "true");
    const j = () => (Math.random() - 0.5) * 2;
    const path = document.createElementNS(NS, "path");
    // a small hand-drawn tick, a little different each time
    path.setAttribute("d", `M${2 + j()} ${8 + j()} Q${5} ${11 + j()} ${7 + j()} ${12} Q${12 + j()} ${6} ${20 + j()} ${2 + j()}`);
    path.setAttribute("pathLength", "1");
    svg.append(path);
    svg.style.left = `${e.pageX}px`;
    svg.style.top = `${e.pageY}px`;
    svg.style.transform = `rotate(${Math.round(j() * 8)}deg)`;
    document.body.append(svg);
    live++;
    svg.addEventListener("animationend", (ev) => {
      if (ev.target !== svg) return;
      svg.remove();
      live--;
    });
  });
}
import "./track.js";

// ---- Phones: a sticky Start button, Start inside the menu, dots under swipe rows ----
const phone = matchMedia("(max-width: 600px)");
const headerStart = document.querySelector(".header-actions > .btn");
if (headerStart) {
  // The menu ends with the same Start button as the header.
  const menu = document.getElementById("phone-menu");
  if (menu && !menu.querySelector(".m-menu-start")) {
    const b = headerStart.cloneNode(true);
    b.classList.add("m-menu-start", "btn-lg");
    b.removeAttribute("data-track");
    b.dataset.track = "start-menu";
    menu.append(b);
  }
  // A Start button fixed to the bottom of the screen once the page's own buttons are out of
  // sight, and out of the way again whenever another Start button or the footer is on screen.
  const bar = headerStart.cloneNode(true);
  bar.className = "btn btn-primary m-start";
  bar.dataset.track = "start-sticky";
  bar.setAttribute("aria-hidden", "true");
  bar.tabIndex = -1;
  document.body.append(bar);
  document.body.classList.add("has-m-start");
  const others = [...document.querySelectorAll('main a.btn-primary, .site-footer')];
  const inView = new Set();
  let scrolled = false;
  const update = () => {
    const on = phone.matches && scrolled && inView.size === 0 && !document.querySelector(".menu-btn[aria-expanded=true]");
    bar.classList.toggle("is-on", on);
    bar.setAttribute("aria-hidden", on ? "false" : "true");
    bar.tabIndex = on ? 0 : -1;
  };
  const seen = new IntersectionObserver((entries) => {
    for (const e of entries) e.isIntersecting ? inView.add(e.target) : inView.delete(e.target);
    update();
  });
  others.forEach((el) => seen.observe(el));
  addEventListener("scroll", () => {
    const s = scrollY > innerHeight * 0.6;
    if (s !== scrolled) (scrolled = s), update();
  }, { passive: true });
  document.querySelector(".menu-btn")?.addEventListener("click", () => setTimeout(update, 0));
  phone.addEventListener?.("change", update);
}

// Dots under each swipe row on phones, showing which card is in view.
for (const row of document.querySelectorAll(".grid, .adv-grid, .price-grid, .designs")) {
  const items = [...row.children];
  if (items.length < 2) continue;
  const dots = document.createElement("div");
  dots.className = "swipe-hint";
  dots.setAttribute("aria-hidden", "true");
  dots.innerHTML = items.map(() => "<i></i>").join("");
  row.after(dots);
  const mark = () => {
    if (!phone.matches) return;
    const left = row.getBoundingClientRect().left;
    let best = 0, bestD = Infinity;
    // Cards are ordered visually (Pro first on phones), so measure where each one is.
    const byPos = [...items].sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left);
    byPos.forEach((it, i) => {
      const d = Math.abs(it.getBoundingClientRect().left - left - 18);
      if (d < bestD) (bestD = d), (best = i);
    });
    [...dots.children].forEach((d, i) => d.classList.toggle("is-on", i === best));
  };
  row.addEventListener("scroll", () => requestAnimationFrame(mark), { passive: true });
  mark();
}
