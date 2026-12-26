// Reads the guides from content/guides/<lang>/*.md.
// Each file starts with a small header between --- lines (title, seo, description, date, order, cover, related),
// then the article in Markdown. A "## FAQ" section, if there is one, becomes the page's FAQ
// (and FAQPage structured data): each "### question" followed by its answer.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(import.meta.dirname, "..");

function parse(file) {
  const raw = readFileSync(file, "utf8");
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`${file}: missing the --- header`);
  const meta = {};
  for (const line of m[1].split("\n")) {
    const i = line.indexOf(":");
    if (i < 0) continue;
    let v = line.slice(i + 1).trim();
    if (/^'.*'$/.test(v) || /^".*"$/.test(v)) v = v.slice(1, -1);
    meta[line.slice(0, i).trim()] = v;
  }
  for (const k of ["title", "description", "date", "cover"])
    if (!meta[k]) throw new Error(`${file}: the header needs "${k}"`);

  let body = m[2].trim();
  const faq = [];
  const at = body.search(/^## FAQ\s*$/m);
  if (at >= 0) {
    const part = body.slice(at).replace(/^## FAQ\s*$/m, "");
    body = body.slice(0, at).trim();
    for (const block of part.split(/^### /m).slice(1)) {
      const [q, ...rest] = block.split("\n");
      faq.push({ q: q.trim(), a: rest.join("\n").trim() });
    }
  }
  // The first paragraph is the short answer to the search question; the cards show it as the excerpt.
  const lead = body.split(/\n\s*\n/)[0].replace(/\*\*?|`/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
  const words = (body + faq.map((f) => f.q + f.a).join(" ")).split(/\s+/).length;
  return {
    ...meta,
    seo: meta.seo || meta.title,
    related: (meta.related || "").split(",").map((s) => s.trim()).filter(Boolean),
    body,
    faq,
    lead,
    minutes: Math.max(2, Math.round(words / 220)),
  };
}

/**
 * Today's date in Tashkent (UTC+5), as YYYY-MM-DD. A guide goes live on its "date:"; the daily
 * rebuild (.github/workflows/daily-guides.yml) publishes it. GUIDES_TODAY=YYYY-MM-DD overrides it.
 */
export function today() {
  return process.env.GUIDES_TODAY || new Date(Date.now() + 5 * 3600_000).toISOString().slice(0, 10);
}

/** Every guide file in one language, published or not. */
function readAll(lang) {
  const dir = join(ROOT, "content/guides", lang);
  return readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => ({ slug: f.replace(/\.md$/, ""), lang, ...parse(join(dir, f)) }));
}

/** Guides still waiting for their date, soonest first. */
export function scheduledGuides(lang = "en") {
  const now = today();
  return readAll(lang)
    .filter((g) => g.date > now)
    .sort((a, b) => a.date.localeCompare(b.date));
}

/**
 * Published guides in one language. On the hub, guides from the last two weeks come first (newest
 * first), then those with "order: n" in place, then the rest, newest first.
 */
const cache = new Map();
export function readGuides(lang = "en") {
  const key = `${lang} ${today()}`;
  if (!cache.has(key)) cache.set(key, published(lang));
  return cache.get(key).map((g) => ({ ...g, related: [...g.related] }));
}

function published(lang) {
  const all = readAll(lang);
  const slugs = new Set(all.map((g) => g.slug));
  for (const g of all)
    for (const r of g.related) if (!slugs.has(r)) throw new Error(`${g.slug}: related guide "${r}" does not exist`);
  const now = today();
  const guides = all.filter((g) => g.date <= now);
  const live = new Set(guides.map((g) => g.slug));
  // A related guide that isn't out yet is left out until it is.
  for (const g of guides) g.related = g.related.filter((r) => live.has(r));
  const fresh = (g) => !g.order && daysBetween(g.date, now) < 14;
  const pos = (g) => (fresh(g) ? 0 : g.order ? Number(g.order) : 1e6);
  guides.sort(
    (a, b) => pos(a) - pos(b) || b.date.localeCompare(a.date) || a.title.localeCompare(b.title),
  );
  return guides;
}

const daysBetween = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 86_400_000);

/** Which languages have a given guide, so pages can list their translations (hreflang). */
export function languagesOf(slug) {
  return readdirSync(join(ROOT, "content/guides")).filter((lang) => {
    try {
      return readGuides(lang).some((g) => g.slug === slug);
    } catch {
      return false;
    }
  });
}
