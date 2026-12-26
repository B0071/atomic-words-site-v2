// The "one app" stage (src/onetool.js). Wide screens: when the stage comes into view, each tile flies into
// the phone row it becomes and that row lights up; "Play again" starts over. Phones: tiles are stacked,
// and each one straightens and shows where it goes as it scrolls in, lighting its row in the phone below.
// With reduced motion everything starts in its final state.
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const narrow = () => matchMedia("(max-width: 760px)").matches;
const STEP = 420; // ms between tiles

for (const stage of document.querySelectorAll("[data-onetool-stage]")) {
  const tiles = [...stage.querySelectorAll(".one-tile")];
  const rows = [...stage.querySelectorAll(".one-row")];
  const done = stage.nextElementSibling;
  const replay = done.querySelector(".one-replay");
  let timers = [];
  let played = false;

  const light = (i) => rows[i]?.classList.add("is-lit");
  const finish = () => {
    rows.forEach((r) => r.classList.add("is-lit"));
    done.classList.add("is-shown");
  };

  if (still) {
    stage.classList.add("is-still");
    tiles.forEach((t) => t.classList.add("is-in"));
    finish();
    continue;
  }

  const reset = () => {
    timers.forEach(clearTimeout);
    timers = [];
    stage.classList.remove("is-merged");
    tiles.forEach((t) => t.classList.remove("is-gone", "is-in"));
    rows.forEach((r) => r.classList.remove("is-lit"));
    done.classList.remove("is-shown");
  };

  // Wide: fly each tile to the centre of its row.
  const play = () => {
    reset();
    played = true;
    tiles.forEach((tile, i) => {
      timers.push(
        setTimeout(() => {
          tile.style.transition = "none";
          tile.style.transform = "";
          const a = tile.getBoundingClientRect();
          const b = rows[+tile.dataset.to].getBoundingClientRect();
          tile.style.setProperty("--dx", `${b.left + b.width / 2 - (a.left + a.width / 2)}px`);
          tile.style.setProperty("--dy", `${b.top + b.height / 2 - (a.top + a.height / 2)}px`);
          tile.offsetWidth; // apply the start before the flight
          tile.style.transition = "";
          tile.classList.add("is-gone");
          timers.push(setTimeout(() => light(+tile.dataset.to), 520));
        }, 500 + i * STEP),
      );
    });
    // The last part (progress) has no tile of its own: it lights after the others.
    timers.push(setTimeout(() => light(rows.length - 1), 500 + tiles.length * STEP + 400));
    timers.push(setTimeout(() => (stage.classList.add("is-merged"), finish()), 500 + tiles.length * STEP + 900));
  };

  // Narrow: one tile at a time, as it scrolls in.
  const perTile = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add("is-in");
        light(+e.target.dataset.to);
        perTile.unobserve(e.target);
        if (tiles.every((t) => t.classList.contains("is-in"))) {
          timers.push(setTimeout(() => (light(rows.length - 1), finish()), 700));
        }
      }
    },
    { rootMargin: "0px 0px -30% 0px" },
  );

  const start = () => {
    if (narrow()) tiles.forEach((t) => perTile.observe(t));
    else
      new IntersectionObserver(
        (entries, io) => {
          if (entries.some((e) => e.isIntersecting)) (io.disconnect(), play());
        },
        { threshold: 0.45 },
      ).observe(stage);
  };
  start();

  replay.addEventListener("click", () => {
    if (narrow()) {
      reset();
      tiles.forEach((t) => perTile.observe(t));
    } else play();
  });

  // Moving between wide and narrow mid-way: start over in the new layout.
  matchMedia("(max-width: 760px)").addEventListener("change", () => {
    reset();
    perTile.disconnect();
    played = false;
    start();
  });
}
