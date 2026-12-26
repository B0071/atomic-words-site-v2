// The line under a price ("Less than one gumma a month", "About two metro rides", …) changes every
// few seconds. With reduced motion it stays on the first one.
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
for (const line of document.querySelectorAll("[data-rotate]")) {
  const items = [...line.children];
  if (items.length < 2 || reduce) continue;
  let i = 0;
  setInterval(() => {
    if (document.hidden) return;
    line.classList.add("is-turning");
    setTimeout(() => {
      items[i].hidden = true;
      i = (i + 1) % items.length;
      items[i].hidden = false;
      line.classList.remove("is-turning");
    }, 260);
  }, 3200);
}
