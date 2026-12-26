// Hand-drawn pencil marks: a rough red underline or circle around a word in a heading
// (<span class="mark" data-mark="underline|circle">), and small blue-pencil notes with an arrow
// (<span class="pencil-note" data-arrow="left|right|down">). Each stroke draws itself once when it
// scrolls into view, like a pencil moving, then stays. With reduced motion they're simply there.
//
// Strokes are plain SVG paths with pathLength="1", so CSS can animate stroke-dashoffset from 1 to 0.
// The wobble comes from a small random generator seeded by the marked text, so a mark looks the
// same on every visit.

const NS = "http://www.w3.org/2000/svg";

function seeded(text) {
  let h = 2166136261;
  for (const ch of text) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

const f = (n) => n.toFixed(1);

/** A wobbly line through points, as a smooth path (Catmull-Rom turned into cubic curves). */
function smooth(pts) {
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const [p0, p1, p2, p3] = [pts[i - 1] ?? pts[i], pts[i], pts[i + 1], pts[i + 2] ?? pts[i + 1]];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d;
}

/** Underline across a w×h box: one firm stroke, then a lighter second pass, as a hand does. */
function underline(rnd, w, h) {
  const line = (y0, from, to, wob) => {
    const pts = [];
    for (let i = 0; i <= 6; i++) {
      const x = from + ((to - from) * i) / 6;
      pts.push([x, y0 + (rnd() - 0.5) * wob + (i / 6) * (rnd() * 0.3 - 0.1) * h]);
    }
    return smooth(pts);
  };
  return [
    line(h * (0.35 + rnd() * 0.15), w * 0.01, w * 0.99, h * 0.35),
    line(h * (0.7 + rnd() * 0.15), w * (0.09 + rnd() * 0.1), w * (0.93 - rnd() * 0.15), h * 0.3),
  ];
}

/** Circle around a w×h box: a bit more than one turn, never quite closing on itself. */
function circle(rnd, w, h) {
  const pts = [];
  const turns = 1.1 + rnd() * 0.08;
  const start = -2.3 + rnd() * 0.4;
  const n = 20;
  for (let i = 0; i <= n; i++) {
    const a = start + (i / n) * turns * Math.PI * 2;
    const r = 1 + (rnd() - 0.5) * 0.07 + (i / n) * 0.05;
    pts.push([w / 2 + Math.cos(a) * (w / 2 - 3) * r, h / 2 + Math.sin(a) * (h / 2 - 3) * r]);
  }
  return [smooth(pts)];
}

/** A curved arrow in a 64×44 box, pointing left, right or down. */
function arrow(dir, rnd) {
  const j = () => (rnd() - 0.5) * 3;
  if (dir === "down")
    return [
      `M${f(26 + j())} 2 C${f(8 + j())} 14 ${f(34 + j())} 30 ${f(18 + j())} 48`,
      `M${f(8 + j())} 38 L18 48 L${f(30 + j())} 42`,
    ];
  const body = `M62 ${f(8 + j())} C${f(44 + j())} ${f(2 + j())} ${f(20 + j())} ${f(10 + j())} 4 ${f(30 + j())}`;
  const head = `M${f(4 + j())} ${f(16 + j())} L4 ${f(30)} L${f(17 + j())} ${f(28 + j())}`;
  return dir === "left"
    ? [body, head]
    : [body, head].map((d) => d.replace(/(-?\d+\.?\d*) (-?\d+\.?\d*)/g, (_, x, y) => `${f(64 - Number(x))} ${y}`));
}

/** A highlighter stroke behind a w×h box: a ragged, slightly tilted band, plus a lighter second pass. */
function highlight(rnd, w, h) {
  const band = (top, bottom, from, to) => {
    const n = 7;
    const tilt = (rnd() - 0.5) * h * 0.12;
    const up = [];
    const down = [];
    for (let i = 0; i <= n; i++) {
      const x = from + ((to - from) * i) / n;
      const lean = (i / n - 0.5) * tilt;
      up.push([x, top + lean + (rnd() - 0.5) * h * 0.09]);
      down.push([x, bottom + lean + (rnd() - 0.5) * h * 0.09]);
    }
    down.reverse();
    const tip = h * 0.06; // chisel-tip ends: the marker starts and stops at a slant
    const rightMid = [to + tip, (up[n][1] + down[0][1]) / 2];
    const leftMid = [from - tip, (up[0][1] + down[n][1]) / 2];
    const back = smooth(down).replace(/^M/, "L");
    return `${smooth(up)} L${f(rightMid[0])} ${f(rightMid[1])} ${back} L${f(leftMid[0])} ${f(leftMid[1])} Z`;
  };
  return [
    band(h * 0.1, h * 0.95, 0, w),
    band(h * (0.22 + rnd() * 0.1), h * (0.6 + rnd() * 0.12), w * (0.04 + rnd() * 0.06), w * (0.86 + rnd() * 0.1)),
  ];
}

function svg(paths, viewBox) {
  const s = document.createElementNS(NS, "svg");
  s.setAttribute("viewBox", viewBox);
  s.setAttribute("aria-hidden", "true");
  for (const d of paths) {
    const p = document.createElementNS(NS, "path");
    p.setAttribute("d", d);
    // Every stroke counts as length 1, so CSS can draw it in with stroke-dashoffset 1 → 0.
    p.setAttribute("pathLength", "1");
    s.append(p);
  }
  return s;
}

/** Marks are drawn at their real size in pixels, so the pencil line keeps one width and nothing stretches. */
function drawMark(el) {
  el.querySelector(":scope > svg")?.remove();
  const kind = ["circle", "highlight"].includes(el.dataset.mark) ? el.dataset.mark : "underline";
  const holder = document.createElementNS(NS, "svg");
  el.append(holder);
  const { width, height } = holder.getBoundingClientRect();
  holder.remove();
  const w = Math.max(1, Math.round(width));
  const h = Math.max(1, Math.round(height));
  const rnd = seeded(el.textContent);
  const shape = kind === "circle" ? circle(rnd, w, h) : kind === "highlight" ? highlight(rnd, w, h) : underline(rnd, w, h);
  el.append(svg(shape, `0 0 ${w} ${h}`));
}

// Guide articles stay plain paper: no grid, no pencil.
const plain = document.body.classList.contains("plain");
const items = [];
const marks = plain ? [] : [...document.querySelectorAll(".mark")];
for (const el of marks) {
  drawMark(el);
  items.push(el);
}
// Headings reflow when the window changes size or the web font arrives: redraw to fit.
let resizeTimer;
const redraw = () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => marks.forEach(drawMark), 150);
};
window.addEventListener("resize", redraw);
document.fonts?.ready.then(redraw);
for (const el of document.querySelectorAll(".pencil-note")) {
  const dir = el.dataset.arrow ?? "left";
  el.append(svg(arrow(dir, seeded(el.textContent)), dir === "down" ? "0 0 40 52" : "0 0 64 44"));
  items.push(el);
}

// Pinned sticky notes drop in once, like the pen marks.
const notes = plain ? [] : [...document.querySelectorAll(".sticky")];

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (reduce || !("IntersectionObserver" in window)) {
  for (const el of [...items, ...notes]) el.classList.add("is-drawn");
} else {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        // A beat after it appears, so the eye catches the pencil moving.
        setTimeout(() => e.target.classList.add("is-drawn"), 250);
        io.unobserve(e.target);
      }
    },
    { rootMargin: "0px 0px -15% 0px", threshold: 1 },
  );
  for (const el of items) io.observe(el);
  // Notes can be clipped a little at the sides by their section, so half in view is enough.
  const noteIo = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        setTimeout(() => e.target.classList.add("is-drawn"), 150);
        noteIo.unobserve(e.target);
      }
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.5 },
  );
  for (const el of notes) noteIo.observe(el);
}
