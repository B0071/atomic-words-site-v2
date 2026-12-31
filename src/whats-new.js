// Fills the What's new page from the app's public feed: GET <app>/api/site/whats-new?lang=en|uz|ru (AW-105).
// It holds only published releases, never the draft. If it doesn't answer, the page says so.
import { DEMO_URL } from "./config.js";

const FEED = new URL("/api/site/whats-new", DEMO_URL);
const FIRST = 5;
const box = document.querySelector("[data-news]");
const lang = document.documentElement.lang;

const make = (tag, className, text = "") => {
  const el = document.createElement(tag);
  if (className) el.className = className;
  el.textContent = text;
  return el;
};

const MONTHS_UZ = "yanvar,fevral,mart,aprel,may,iyun,iyul,avgust,sentabr,oktabr,noyabr,dekabr".split(",");
function dayOf(date) {
  const at = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(at.getTime())) return "";
  // Browsers don't all know Uzbek's months.
  if (lang === "uz") return `${at.getUTCFullYear()}-yil ${at.getUTCDate()}-${MONTHS_UZ[at.getUTCMonth()]}`;
  return at.toLocaleDateString(lang === "ru" ? "ru-RU" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

function release(r) {
  const el = make("article", "news-release");
  el.id = `v${r.version}`;
  const meta = make("p", "news-meta");
  const time = make("time", "", dayOf(r.date));
  time.dateTime = r.date;
  meta.append(time, make("span", "", `${box.dataset.version} ${r.version}`));
  const body = make("div", "news-body");
  body.append(make("h2", "", r.name));
  if (r.summary) body.append(make("p", "news-summary", r.summary));
  const list = make("ul", "news-list");
  for (const c of r.changes) {
    const type = ["new", "improved", "fixed"].includes(c.type) ? c.type : "new";
    const item = make("li");
    const text = make("div");
    text.append(make("h3", "", c.title), make("p", "", c.body));
    item.append(make("span", `news-tag is-${type}`, box.dataset[type]), text);
    list.append(item);
  }
  body.append(list);
  el.append(meta, body);
  return el;
}

function show(releases) {
  // An address with a version (#v2.6.0) opens at it, even an old one.
  const wanted = releases.findIndex((r) => `#v${r.version}` === location.hash);
  const first = Math.max(FIRST, wanted + 1);
  box.append(...releases.slice(0, first).map(release));
  if (releases.length > first) {
    const more = make("button", "btn btn-ghost news-more", box.dataset.more);
    more.type = "button";
    more.addEventListener("click", () => {
      const rest = releases.slice(first).map(release);
      more.replaceWith(...rest);
      rest[0].tabIndex = -1;
      rest[0].focus({ preventScroll: true });
    });
    box.append(more);
  }
  if (wanted >= 0) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}

async function load() {
  FEED.searchParams.set("lang", lang);
  try {
    const res = await fetch(FEED, { credentials: "omit", signal: AbortSignal.timeout(10_000) });
    if (!res.ok) throw new Error(String(res.status));
    const { releases } = await res.json();
    if (!releases?.length) throw new Error("no releases");
    show(releases);
  } catch {
    box.querySelector("[data-news-off]").hidden = false;
  }
  box.querySelector("[data-news-loading]").remove();
  box.removeAttribute("aria-busy");
}
if (box) load();
