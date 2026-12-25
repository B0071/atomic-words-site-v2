// The Buy a gift card form: swaps the card picture, keeps the message and price up to date,
// and builds the link that opens the same gift flow in the Telegram Mini App.
import { GIFT_APP_URL, GIFT_PRICES } from "./site.js";

const form = document.getElementById("buy-form");
const btn = document.getElementById("buy-btn");

/** A starting message per card type. Replaced only while the buyer hasn't written their own. */
const MESSAGES = {
  standard: "Here's a little gift for your English. One new word a day, and they'll stay with you.",
  birthday: "Happy birthday! Here's a year of new words, one small brick at a time.",
  newyear: "Happy New Year! A new year, and plenty of new words to go with it.",
  navruz: "Navruz muborak! A fresh start for spring, and for your English.",
  teacher: "Thank you for everything you teach us. This one's for your own learning.",
  graduation: "Congratulations, graduate! Keep the words coming in your next chapter.",
};

const fmt = (n) => n.toLocaleString("en-US");
const val = (name) => form.elements[name].value;
let msgTouched = false;

function encode(order) {
  const bytes = new TextEncoder().encode(JSON.stringify(order));
  const b64 = btoa(String.fromCharCode(...bytes)).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
  return `gift-${b64}`;
}

function render() {
  const card = val("card");
  const plan = Number(val("plan"));
  const qty = Math.min(100, Math.max(1, Number(val("qty")) || 1));
  const forWho = val("for");

  for (const c of document.querySelectorAll("[data-card]")) c.classList.toggle("is-on", c.dataset.card === card);
  for (const s of document.querySelectorAll("[data-card-plan]"))
    s.textContent = `Premium · ${plan} month${plan > 1 ? "s" : ""}${qty > 1 ? ` · ×${qty}` : ""}`;

  for (const f of document.querySelectorAll("[data-for-only]")) f.hidden = f.dataset.forOnly !== forWho;
  for (const h of document.querySelectorAll("[data-for-hint]")) h.hidden = h.dataset.forHint !== forWho;

  if (!msgTouched) form.elements.msg.value = MESSAGES[card];
  document.querySelector("[data-msg-count]").textContent = form.elements.msg.value.length;

  document.querySelector("[data-price]").textContent = `Pay ${fmt(GIFT_PRICES[plan] * qty)} UZS`;

  const agreed = form.elements.agree.checked;
  btn.classList.toggle("is-disabled", !agreed);
  btn.setAttribute("aria-disabled", String(!agreed));

  // Everything the Mini App needs to open the gift flow already filled in. Telegram allows
  // letters, digits, _ and - in startapp, up to 512 characters, so the choices travel as base64url.
  const order = { c: card, p: plan, q: qty, f: forWho };
  if (forWho === "other") Object.assign(order, { to: val("to").trim(), from: val("from").trim(), m: val("msg").trim() });
  // A long message in Cyrillic can pass the limit: then it's shortened, and the buyer can finish it in the app.
  let param = encode(order);
  while (param.length > 512 && order.m) {
    order.m = order.m.slice(0, -10);
    param = encode(order);
  }
  btn.href = GIFT_APP_URL + param;
}

form.addEventListener("input", (e) => {
  if (e.target.name === "msg") msgTouched = form.elements.msg.value !== MESSAGES[val("card")];
  render();
});
form.addEventListener("change", render);
form.addEventListener("submit", (e) => e.preventDefault());

for (const b of form.querySelectorAll("[data-qty]"))
  b.addEventListener("click", () => {
    const q = form.elements.qty;
    q.value = Math.min(100, Math.max(1, (Number(q.value) || 1) + Number(b.dataset.qty)));
    render();
  });

btn.addEventListener("click", (e) => {
  if (!form.elements.agree.checked) {
    e.preventDefault();
    form.querySelector(".check").classList.add("needs");
    form.elements.agree.focus();
  }
});
form.elements.agree.addEventListener("change", () => form.querySelector(".check").classList.remove("needs"));

render();
