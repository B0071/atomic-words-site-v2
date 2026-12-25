// The Buy a gift card form: swaps the card picture, keeps the message and price up to date,
// and builds the link that opens the same gift flow in the Telegram Mini App.
import { GIFT_APP_URL, GIFT_PRICES } from "./site.js";

const form = document.getElementById("buy-form");
const btn = document.getElementById("buy-btn");

const lang = ["ru", "uz"].includes(document.documentElement.lang) ? document.documentElement.lang : "en";

/** A starting message per card type and language. Replaced only while the buyer hasn't written their own. */
const MESSAGES = {
  en: {
    standard: "Here's a little gift for your English. One new word a day, and they'll stay with you.",
    birthday: "Happy birthday! Here's a year of new words, one small brick at a time.",
    newyear: "Happy New Year! A new year, and plenty of new words to go with it.",
    navruz: "Navruz muborak! A fresh start for spring, and for your English.",
    teacher: "Thank you for everything you teach us. This one's for your own learning.",
    graduation: "Congratulations, graduate! Keep the words coming in your next chapter.",
  },
  ru: {
    standard: "Небольшой подарок для твоего английского. По слову в день, и они останутся с тобой.",
    birthday: "С днём рождения! Пусть этот год будет полон новых слов, кирпичик за кирпичиком.",
    newyear: "С Новым годом! Новый год и много новых слов вместе с ним.",
    navruz: "Навруз муборак! Свежий старт для весны и для твоего английского.",
    teacher: "Спасибо за всё, чему вы нас учите. А это для вашей собственной учёбы.",
    graduation: "Поздравляю с выпуском! Пусть новые слова будут с тобой и в следующей главе.",
  },
  uz: {
    standard: "Ingliz tilingiz uchun kichik sovgʻa. Kuniga bitta yangi soʻz — va ular siz bilan qoladi.",
    birthday: "Tugʻilgan kuningiz bilan! Bu yil yangi soʻzlarga boy boʻlsin, gʻishtma-gʻisht.",
    newyear: "Yangi yilingiz bilan! Yangi yil va u bilan birga koʻplab yangi soʻzlar.",
    navruz: "Navroʻz muborak! Bahor uchun ham, ingliz tilingiz uchun ham yangi boshlanish.",
    teacher: "Bizga oʻrgatgan hamma narsangiz uchun rahmat. Bu esa oʻzingizning oʻqishingiz uchun.",
    graduation: "Bitiruv bilan tabriklayman! Keyingi bosqichda ham yangi soʻzlar siz bilan boʻlsin.",
  },
}[lang];

/** "3 months" in each language (Russian needs the right plural form). */
const months = (n) => {
  if (lang === "uz") return `${n} oy`;
  if (lang === "ru") {
    const d = n % 10;
    const t = n % 100;
    return `${n} ${d === 1 && t !== 11 ? "месяц" : d >= 2 && d <= 4 && (t < 12 || t > 14) ? "месяца" : "месяцев"}`;
  }
  return `${n} month${n > 1 ? "s" : ""}`;
};
/** 79,000 in English; 79 000 in Russian and Uzbek. */
const fmt = (n) => (lang === "en" ? n.toLocaleString("en-US") : String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0"));
const payText = (sum) =>
  ({ en: `Pay ${fmt(sum)} UZS`, ru: `Оплатить ${fmt(sum)} сум`, uz: `${fmt(sum)} soʻm toʻlash` })[lang];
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
    s.textContent = `Premium · ${months(plan)}${qty > 1 ? ` · ×${qty}` : ""}`;

  for (const f of document.querySelectorAll("[data-for-only]")) f.hidden = f.dataset.forOnly !== forWho;
  for (const h of document.querySelectorAll("[data-for-hint]")) h.hidden = h.dataset.forHint !== forWho;

  if (!msgTouched) form.elements.msg.value = MESSAGES[card];
  document.querySelector("[data-msg-count]").textContent = form.elements.msg.value.length;

  document.querySelector("[data-price]").textContent = payText(GIFT_PRICES[plan] * qty);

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
