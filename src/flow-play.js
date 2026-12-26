// Draws the lines of the "How it works" flow (src/flow.js) between its boxes, then sends sample words along
// them: grey where they're met, blue in the word bank, amber while practised, glowing green once active.
// Lines are re-drawn when the layout changes (side by side on wide screens, stacked on phones).
// Runs only while the diagram is on screen; with reduced motion the lines are drawn and nothing moves.
const WORDS = ["resilient", "give up", "thorough", "bargain", "commute", "reluctant", "figure out", "vivid", "cope with", "eager", "run out of", "subtle"];
const NS = "http://www.w3.org/2000/svg";
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const SPEED = 0.16; // px per ms
const EVERY = 1500; // ms between words

for (const flow of document.querySelectorAll("[data-flow]")) {
  const svg = flow.querySelector(".flow-lines");
  const layer = flow.querySelector(".flow-words");
  const made = flow.querySelector(".flow-made");
  const from = [...flow.querySelectorAll(".flow-from")];
  const bank = flow.querySelector(".flow-bank");
  const modes = [...flow.querySelectorAll(".flow-mode")];
  const out = flow.querySelector(".flow-out");
  let lines = { in: [], mid: [], out: [] };

  // A curve from one box to another: sideways when the target is to the right, downwards when it's below.
  const curve = (a, b) => {
    const box = flow.getBoundingClientRect();
    const r1 = a.getBoundingClientRect();
    const r2 = b.getBoundingClientRect();
    const side = r2.left >= r1.right - 4;
    let x1, y1, x2, y2, d;
    if (side) {
      x1 = r1.right - box.left; y1 = r1.top + r1.height / 2 - box.top;
      x2 = r2.left - box.left; y2 = r2.top + r2.height / 2 - box.top;
      const k = (x2 - x1) / 2;
      d = `M${x1},${y1} C${x1 + k},${y1} ${x2 - k},${y2} ${x2},${y2}`;
    } else {
      // Stacked: run between the blocks, from below one column to above the next, so no line crosses a box.
      const c1 = a.closest(".flow-col").getBoundingClientRect();
      const c2 = b.closest(".flow-col").getBoundingClientRect();
      x1 = r1.left + r1.width / 2 - box.left; y1 = c1.bottom + 4 - box.top;
      x2 = r2.left + r2.width / 2 - box.left; y2 = c2.top - 4 - box.top;
      const k = (y2 - y1) / 2;
      d = `M${x1},${y1} C${x1},${y1 + k} ${x2},${y2 - k} ${x2},${y2}`;
    }
    const p = document.createElementNS(NS, "path");
    p.setAttribute("d", d);
    svg.append(p);
    return p;
  };

  const draw = () => {
    svg.replaceChildren();
    const box = flow.getBoundingClientRect();
    svg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
    svg.setAttribute("width", box.width);
    svg.setAttribute("height", box.height);
    lines = {
      in: from.map((n) => curve(n, bank)),
      mid: modes.map((n) => curve(bank, n)),
      out: modes.map((n) => curve(n, out)),
    };
  };
  draw();
  new ResizeObserver(() => draw()).observe(flow);
  if (still) continue;

  const pulse = (el) => {
    el.classList.remove("is-hit");
    el.offsetWidth;
    el.classList.add("is-hit");
  };
  const ease = (x) => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2);

  // Moves the word along one line; resolves on arrival. The line glows while it carries a word.
  const travel = (word, path) =>
    new Promise((done) => {
      const len = path.getTotalLength();
      const time = Math.max(900, len / SPEED);
      path.classList.add("is-live");
      let t0;
      const step = (now) => {
        if (!path.isConnected) return (word.remove(), done(false)); // re-drawn mid-way
        t0 ??= now;
        const k = Math.min(1, (now - t0) / time);
        const pt = path.getPointAtLength(len * ease(k));
        word.style.transform = `translate(${pt.x}px, ${pt.y}px) translate(-50%, -50%)`;
        if (k < 1) requestAnimationFrame(step);
        else (path.classList.remove("is-live"), done(true));
      };
      requestAnimationFrame(step);
    });

  let n = 0;
  const send = async () => {
    const i = n++;
    const word = document.createElement("span");
    word.className = "fw s0";
    word.textContent = WORDS[i % WORDS.length];
    layer.append(word);
    const a = i % from.length;
    const m = (i * 5 + 1) % modes.length; // spread the words over the study modes
    if (!(await travel(word, lines.in[a]))) return;
    pulse(bank);
    word.className = "fw s1";
    if (!(await travel(word, lines.mid[m]))) return;
    pulse(modes[m]);
    word.className = "fw s2";
    if (!(await travel(word, lines.out[m]))) return;
    pulse(out);
    word.className = "fw s3";
    // The word joins the active list for a while, the travelling copy fades.
    const chip = word.cloneNode(true);
    chip.style.transform = "";
    made.prepend(chip);
    while (made.children.length > 3) made.lastChild.remove();
    word.classList.add("is-done");
    setTimeout(() => word.remove(), 600);
  };

  let timer = 0;
  const run = (on) => {
    clearInterval(timer);
    if (on) (send(), (timer = setInterval(send, EVERY)));
  };
  let visible = false;
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    run(visible && !document.hidden);
  }).observe(flow);
  document.addEventListener("visibilitychange", () => run(visible && !document.hidden));
}
