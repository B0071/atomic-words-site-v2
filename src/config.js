// The production app's address (the host the Mini App runs on, e.g. "https://…").
// Used by the visit statistics (src/track.js) and the integrations form (src/partner-form.js).
// Empty: statistics stay off and the form explains how to reach us on Telegram instead.
export const APP_HOST = "";

// The live demo (AW-464): the real Mini App with a sample account, published at /demo/ on the app's host by
// every release. It has its own address here because APP_HOST also turns on the statistics and the form.
// Empty: /demo and the home page show the small phone demo instead.
export const DEMO_URL = "https://atomic-words.bekhruzshofficial.workers.dev/demo/";
