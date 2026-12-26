// The production app's address (the host the Mini App runs on, e.g. "https://…").
// Used by the visit statistics (src/track.js) and the integrations form (src/partner-form.js).
// Empty: statistics stay off and the form explains how to reach us on Telegram instead.
export const APP_HOST = "";

// The live demo (AW-464): a static build of the real Mini App with a sample account, published at /demo/
// on the app's host. Turn DEMO_LIVE on once it's deployed there; until then (or while APP_HOST is empty)
// /demo and the home page show the small phone demo instead.
export const DEMO_LIVE = false;
export const DEMO_URL = DEMO_LIVE && APP_HOST ? `${APP_HOST.replace(/\/$/, "")}/demo/` : "";
