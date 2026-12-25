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

/** All guides in one language, newest first, then by title. */
export function readGuides(lang = "en") {
  const dir = join(ROOT, "content/guides", lang);
  const guides = readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => ({ slug: f.replace(/\.md$/, ""), lang, ...parse(join(dir, f)) }));
  // "order: n" in the header puts a guide in place on the hub; guides without one follow, newest first.
  const pos = (g) => (g.order ? Number(g.order) : 1e6);
  guides.sort((a, b) => pos(a) - pos(b) || b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
  const slugs = new Set(guides.map((g) => g.slug));
  for (const g of guides)
    for (const r of g.related) if (!slugs.has(r)) throw new Error(`${g.slug}: related guide "${r}" does not exist`);
  return guides;
}

/** Which languages have a given guide, so pages can list their translations (hreflang). */
export function languagesOf(slug) {
  return readdirSync(join(ROOT, "content/guides")).filter((lang) => {
    try {
      return readdirSync(join(ROOT, "content/guides", lang)).includes(`${slug}.md`);
    } catch {
      return false;
    }
  });
}
