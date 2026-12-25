// Draws the guides' cover pictures and the social preview images (Open Graph, 1200×630).
//   public/guides/covers/<cover>.svg  simple brand illustrations, used on the cards and at the top of each guide
//   public/og/<name>.png              the picture a link shows when shared (chat apps, X, LinkedIn, search)
// Run after adding a guide or changing a title: npm run covers   (needs Playwright with Chromium)
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { readGuides } from "./guides-data.mjs";

const ROOT = join(import.meta.dirname, "..");
const INK = "#1f2023";
const BLUE = "#2481cc";
const BLUE_SOFT = "#e8f2fb";
const SUN = "#f7d774";
const SUN_SOFT = "#fdf5d8";
const WHITE = "#ffffff";

const brick = (x, y, w, h, fill, r = 10) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;

/** One drawing per kind of guide. All are 1200×630, flat colour, no text. */
const MOTIFS = {
  // A wall going up, one brick lit.
  bricks: {
    bg: SUN_SOFT,
    art: () => {
      const rows = [
        [520, 3],
        [445, 4],
        [370, 5],
      ];
      let out = "";
      rows.forEach(([y, n], r) => {
        const total = n * 150 + (n - 1) * 14;
        const x0 = 600 - total / 2;
        for (let i = 0; i < n; i++) out += brick(x0 + i * 164, 480 - r * 82, 150, 68, INK);
      });
      out += brick(525, 234, 150, 68, BLUE);
      out += `<path d="M600 150v40M548 168l20 22M652 168l-20 22" stroke="${BLUE}" stroke-width="10" stroke-linecap="round"/>`;
      return out;
    },
  },
  // Two forgetting curves: one falling, one kept up by reviews.
  curve: {
    bg: BLUE_SOFT,
    art: () => `
      <path d="M170 500H1030M170 500V130" stroke="${INK}" stroke-opacity=".25" stroke-width="6" stroke-linecap="round"/>
      <path d="M180 150C300 380 520 450 1020 480" fill="none" stroke="${INK}" stroke-opacity=".35" stroke-width="10" stroke-dasharray="4 22" stroke-linecap="round"/>
      <path d="M180 150C230 260 260 300 300 310L310 170C380 250 420 270 470 275L480 175C580 230 640 240 720 240L730 180C850 205 930 210 1020 212" fill="none" stroke="${BLUE}" stroke-width="14" stroke-linejoin="round" stroke-linecap="round"/>
      ${[305, 475, 725].map((x) => `<circle cx="${x}" cy="${x === 305 ? 170 : x === 475 ? 175 : 180}" r="18" fill="${SUN}" stroke="${INK}" stroke-width="6"/>`).join("")}`,
  },
  // A fanned stack of flashcards.
  cards: {
    bg: SUN_SOFT,
    art: () => `
      <g transform="rotate(-12 600 330)">${brick(400, 170, 400, 260, WHITE, 26)}<rect x="400" y="170" width="400" height="260" rx="26" fill="none" stroke="${INK}" stroke-opacity=".2" stroke-width="4"/></g>
      <g transform="rotate(8 600 330)">${brick(400, 170, 400, 260, WHITE, 26)}<rect x="400" y="170" width="400" height="260" rx="26" fill="none" stroke="${INK}" stroke-opacity=".2" stroke-width="4"/></g>
      ${brick(400, 180, 400, 260, INK, 26)}
      ${brick(450, 250, 220, 28, WHITE, 14)}${brick(450, 300, 300, 18, "#6f737c", 9)}${brick(450, 334, 250, 18, "#6f737c", 9)}
      ${brick(450, 384, 120, 30, BLUE, 15)}`,
  },
  // Two chain links: words that go together.
  links: {
    bg: BLUE_SOFT,
    art: () => `
      <rect x="300" y="235" width="340" height="160" rx="80" fill="none" stroke="${INK}" stroke-width="34"/>
      <rect x="560" y="235" width="340" height="160" rx="80" fill="none" stroke="${BLUE}" stroke-width="34"/>
`,
  },
  // One root, many branches: a word family.
  tree: {
    bg: SUN_SOFT,
    art: () => {
      const leaves = [
        [330, 170],
        [470, 130],
        [730, 130],
        [870, 170],
        [600, 110],
      ];
      return `
        <path d="M600 520V300" stroke="${INK}" stroke-width="22" stroke-linecap="round"/>
        ${leaves.map(([x, y]) => `<path d="M600 330Q${(600 + x) / 2} ${y + 120} ${x} ${y + 40}" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>`).join("")}
        ${leaves.map(([x, y], i) => brick(x - 70, y, 140, 64, i === 4 ? BLUE : INK, 14)).join("")}
        ${brick(520, 500, 160, 60, BLUE, 14)}`;
    },
  },
  // A video frame with a play button and a sound wave.
  play: {
    bg: BLUE_SOFT,
    art: () => `
      ${brick(330, 130, 540, 320, INK, 30)}
      <path d="M560 225v130l110-65z" fill="${WHITE}"/>
      ${Array.from({ length: 15 }, (_, i) => {
        const h = [20, 44, 70, 38, 90, 56, 30, 74, 48, 96, 40, 64, 28, 52, 22][i];
        return brick(390 + i * 30, 520 - h / 2, 16, h, i % 4 === 1 ? BLUE : INK, 8);
      }).join("")}`,
  },
  // A month grid filling up with ticks.
  calendar: {
    bg: SUN_SOFT,
    art: () => {
      let out = brick(350, 120, 500, 400, WHITE, 28) + brick(350, 120, 500, 80, INK, 28) + brick(350, 170, 500, 30, INK, 0);
      for (let r = 0; r < 4; r++)
        for (let c = 0; c < 7; c++) {
          const x = 380 + c * 66;
          const y = 225 + r * 70;
          const done = r * 7 + c < 19;
          out += brick(x, y, 50, 50, done ? BLUE : BLUE_SOFT, 12);
          if (done) out += `<path d="M${x + 14} ${y + 26}l8 8 15-17" fill="none" stroke="${WHITE}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
        }
      return out;
    },
  },
  // A gift box with a ribbon, one lit brick on the lid.
  gift: {
    bg: SUN_SOFT,
    art: () => `
      ${brick(380, 250, 440, 270, INK, 22)}
      ${brick(350, 190, 500, 80, INK, 18)}
      ${brick(570, 190, 60, 330, BLUE, 0)}
      <path d="M600 190C540 110 470 120 480 160C490 195 560 190 600 190ZM600 190C660 110 730 120 720 160C710 195 640 190 600 190Z" fill="none" stroke="${BLUE}" stroke-width="18" stroke-linejoin="round"/>
      ${brick(420, 300, 90, 40, SUN, 8)}${brick(690, 420, 90, 40, WHITE, 8)}`,
  },
  // A word moving from understanding (ear) to using (speech).
  arrows: {
    bg: BLUE_SOFT,
    art: () => `
      <circle cx="360" cy="315" r="120" fill="${WHITE}" stroke="${INK}" stroke-opacity=".2" stroke-width="6"/>
      <circle cx="840" cy="315" r="120" fill="${INK}"/>
      <path d="M520 315h140" stroke="${BLUE}" stroke-width="22" stroke-linecap="round"/>
      <path d="M630 270l55 45-55 45" fill="none" stroke="${BLUE}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>
      ${brick(300, 290, 120, 22, INK, 11)}${brick(320, 326, 80, 16, "#9a9ea7", 8)}
      ${brick(780, 290, 120, 22, WHITE, 11)}${brick(780, 326, 90, 16, SUN, 8)}`,
  },
};

export function coverSvg(name) {
  const m = MOTIFS[name];
  if (!m) throw new Error(`No cover called ${name}`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630" role="img"><rect width="1200" height="630" fill="${m.bg}"/>${m.art()}</svg>\n`;
}

const esc = (s) => String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;");

/** The share picture: the cover on the right, the title and the logo on the left. */
function ogHtml({ title, kicker, cover, screen }) {
  const font = readFileSync(join(ROOT, "public/fonts/inter-latin.woff2")).toString("base64");
  const logo = readFileSync(join(ROOT, "public/logo.svg"), "utf8");
  const art = cover
    ? `<div class="art">${coverSvg(cover).replace('role="img"', 'preserveAspectRatio="xMidYMid slice"')}</div>`
    : `<div class="art shot"><img src="${pathToFileURL(join(ROOT, "public/screens", screen)).href}"></div>`;
  return `<!doctype html><html><head><style>
    @font-face{font-family:Inter;src:url(data:font/woff2;base64,${font}) format("woff2");font-weight:100 900}
    *{margin:0;box-sizing:border-box}
    body{width:1200px;height:630px;font-family:Inter;background:#fff;color:${INK};display:grid;grid-template-columns:560px 1fr;overflow:hidden}
    .text{padding:64px 40px 56px 64px;display:flex;flex-direction:column}
    .brand{display:flex;align-items:center;gap:14px;font-weight:800;font-size:28px}
    .brand svg{width:64px;height:34px}
    .kicker{margin-top:auto;font-weight:700;font-size:22px;color:${BLUE};text-transform:uppercase;letter-spacing:.06em}
    h1{margin-top:14px;font-size:${title.length > 60 ? 44 : 52}px;line-height:1.08;letter-spacing:-.025em;font-weight:800}
    .art{position:relative;overflow:hidden}
    .art svg{position:absolute;inset:0;width:100%;height:100%}
    .shot{background:${BLUE_SOFT}}
    .shot img{position:absolute;left:40px;top:60px;width:900px;border-radius:14px;box-shadow:0 30px 60px -20px rgba(31,32,35,.35)}
  </style></head><body>
    <div class="text"><div class="brand">${logo.replace("<svg", '<svg preserveAspectRatio="xMidYMid meet"')}Atomic Words</div>
    <div class="kicker">${esc(kicker)}</div><h1>${esc(title)}</h1></div>${art}</body></html>`;
}

async function main() {
  const guides = readGuides();
  mkdirSync(join(ROOT, "public/guides/covers"), { recursive: true });
  mkdirSync(join(ROOT, "public/og"), { recursive: true });
  for (const name of Object.keys(MOTIFS)) writeFileSync(join(ROOT, "public/guides/covers", `${name}.svg`), coverSvg(name));

  const shares = [
    { file: "home", kicker: "Vocabulary in Telegram", title: "Keep every word you learn.", screen: "home-laptop.webp" },
    { file: "features", kicker: "Features", title: "Everything you need to make words stick.", screen: "study-laptop.webp" },
    { file: "download", kicker: "Download", title: "Nothing to download. It's already in Telegram.", screen: "words-laptop.webp" },
    { file: "gift", kicker: "Gift cards", title: "Give words that stay. Gift Atomic Words Premium.", cover: "gift" },
    { file: "invite", kicker: "Invite friends", title: "Invite friends. You both get Premium days.", cover: "links" },
    { file: "guides", kicker: "Guides", title: "Learn vocabulary that stays.", cover: "bricks" },
    ...guides.map((g) => ({ file: `guide-${g.slug}`, kicker: "Guide", title: g.title, cover: g.cover })),
  ];

  const { chromium } = createRequire(import.meta.url)("playwright");
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  for (const s of shares) {
    await page.setContent(ogHtml(s), { waitUntil: "load" });
    await page.screenshot({ path: join(ROOT, "public/og", `${s.file}.png`) });
    console.log(`public/og/${s.file}.png`);
  }
  // A square logo for structured data (the publisher's logo on guides) and app icons.
  await page.setViewportSize({ width: 512, height: 512 });
  await page.setContent(
    `<body style="margin:0;width:512px;height:512px;display:grid;place-items:center;background:#fff">${readFileSync(join(ROOT, "public/logo.svg"), "utf8").replace("<svg", '<svg style="width:400px;height:auto"')}</body>`,
  );
  await page.screenshot({ path: join(ROOT, "public/icon-512.png") });
  console.log("public/icon-512.png");
  await browser.close();
  const unused = readdirSync(join(ROOT, "public/og")).filter((f) => !shares.some((s) => `${s.file}.png` === f));
  if (unused.length) console.log("Not used any more:", unused.join(", "));
}

await main();
