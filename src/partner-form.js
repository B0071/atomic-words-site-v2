// The integrations form (developers/): sends the request to the app (POST /api/site/partner-request).
// Field names match the app's (src/db/partners.ts there). "website" is a hidden trap for bots.
// If the app's address isn't set yet, or sending fails, the form makes way for a note to write on Telegram.
import { APP_HOST } from "./config.js";

const form = document.querySelector(".partner-form");
if (form) {
  const done = document.querySelector(".pf-done");
  const failed = document.querySelector(".pf-failed");
  const error = form.querySelector(".pf-error");
  const button = form.querySelector(".pf-send");
  const ENDPOINT = APP_HOST ? `${APP_HOST.replace(/\/$/, "")}/api/site/partner-request` : "";

  const show = (box) => {
    form.hidden = true;
    box.hidden = false;
    box.focus();
    box.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  const reason = failed.querySelector(".pf-reason");
  const back = failed.querySelector(".pf-back");
  // canRetry: the form itself can be fixed or resent later (400, 429), so offer a way back to it.
  const fail = (text, canRetry = false) => {
    reason.textContent = text || "";
    reason.hidden = !text;
    back.hidden = !canRetry;
    show(failed);
  };
  back.addEventListener("click", () => {
    failed.hidden = true;
    form.hidden = false;
    form.querySelector("input, textarea").focus();
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    error.hidden = true;
    const data = Object.fromEntries(new FormData(form));
    for (const k of Object.keys(data)) data[k] = String(data[k]).trim();
    // The browser checks name and details; one way to reply is needed too.
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    if (!data.email && !data.telegram) {
      error.textContent = form.dataset.msgReply;
      error.hidden = false;
      form.querySelector("#pf-email").focus();
      return;
    }
    if (data.website) return show(done); // a bot filled the trap: pretend all is well
    if (!data.connect) data.connect = "other";
    if (!ENDPOINT) return fail("");
    button.disabled = true;
    button.textContent = form.dataset.msgSending;
    try {
      const ctl = new AbortController();
      const timer = setTimeout(() => ctl.abort(), 12000);
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify(data),
        credentials: "omit",
        signal: ctl.signal,
      });
      clearTimeout(timer);
      // Only 204 means saved. 400: a field is missing or too long; 429: too many; 403: wrong origin.
      if (res.status === 204) show(done);
      else if (res.status === 400 || res.status === 429) fail(form.dataset[`err-${res.status}`], true);
      else fail(form.dataset.errOther);
    } catch {
      fail(form.dataset.errOther);
    } finally {
      button.disabled = false;
      button.textContent = form.dataset.msgSend;
    }
  });
}
