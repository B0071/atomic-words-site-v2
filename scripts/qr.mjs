// Draws the QR codes on the download page as SVG files in public/qr/.
// Run again only if a link changes: npm run qr
import { mkdirSync, writeFileSync } from "node:fs";
import QRCode from "qrcode";

const CODES = {
  bot: "https://t.me/atomic_words_bot?start=src_landing",
  app: "https://t.me/atomic_words_bot?startapp=src_landing",
};

mkdirSync("public/qr", { recursive: true });
for (const [name, url] of Object.entries(CODES)) {
  const svg = await QRCode.toString(url, { type: "svg", margin: 0, color: { dark: "#1f2023", light: "#0000" } });
  writeFileSync(`public/qr/${name}.svg`, svg);
  console.log(`public/qr/${name}.svg ← ${url}`);
}
