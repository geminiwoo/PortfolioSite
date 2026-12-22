// Renders a WebP thumbnail for every SVG in public/diagrams/ into
// public/diagrams/thumbs/, for the Notes cards (the full SVG only loads in the viewer).
//
// Usage: node scripts/diagram-thumbs.mjs
// Needs Google Chrome installed (driven through playwright-core). Chrome, not an
// image library, because the SVGs embed Excalidraw's fonts as @font-face data
// URLs, which only a browser renders faithfully.

import { createServer } from "node:http";
import { readdirSync, readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import path from "node:path";
import { chromium } from "playwright-core";

const DIR = path.join(process.cwd(), "public", "diagrams");
const OUT = path.join(DIR, "thumbs");
// Cards are ~260px wide at 16:10; 2x for high-density screens.
const WIDTH = 640;
const HEIGHT = 400;
const QUALITY = 0.82;

// Same-origin server so the canvas is not tainted and toDataURL works.
const server = createServer((req, res) => {
  const name = path.basename(decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (!name.endsWith(".svg")) {
    res.writeHead(200, { "content-type": "text/html" }).end("<!doctype html><title>thumbs</title>");
    return;
  }
  try {
    res.writeHead(200, { "content-type": "image/svg+xml" }).end(readFileSync(path.join(DIR, name)));
  } catch {
    res.writeHead(404).end();
  }
}).listen(0, "127.0.0.1");
await new Promise((r) => server.once("listening", r));
const origin = `http://127.0.0.1:${server.address().port}`;

const svgs = readdirSync(DIR).filter((f) => f.endsWith(".svg")).sort();
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ channel: "chrome" });
const context = await browser.newContext();
await context.route("**/*", (route) =>
  route.request().url().startsWith(origin + "/") ? route.continue() : route.abort(),
);
const page = await context.newPage();
await page.goto(origin + "/");

for (const file of svgs) {
  const dataUrl = await page.evaluate(
    async ({ src, width, height, quality }) => {
      const img = new Image();
      img.src = src;
      await img.decode();
      // A portrait diagram shrunk whole into a 16:10 card is an unreadable sliver,
      // so it shows its top section at the card's ratio; the viewer has the rest.
      const sw = img.naturalWidth;
      const sh = img.naturalHeight > sw ? Math.round((sw * height) / width) : img.naturalHeight;
      const scale = Math.min(width / sw, height / sh, 1);
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(sw * scale));
      canvas.height = Math.max(1, Math.round(sh * scale));
      const ctx = canvas.getContext("2d");
      ctx.imageSmoothingQuality = "high";
      const draw = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        if (sh === img.naturalHeight) ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        else ctx.drawImage(img, 0, 0, sw, sh, 0, 0, canvas.width, canvas.height);
        return canvas.toDataURL("image/webp", quality);
      };
      // decode() can resolve before the embedded @font-face data URLs are ready (an SVG
      // with many CJK font subsets drew with no text at all), so redraw until two
      // frames match.
      let prev = draw();
      for (let i = 0; i < 20; i++) {
        await new Promise((r) => setTimeout(r, 250));
        const next = draw();
        if (next === prev) break;
        prev = next;
      }
      return prev;
    },
    { src: `${origin}/${encodeURIComponent(file)}`, width: WIDTH, height: HEIGHT, quality: QUALITY },
  );
  const out = path.join(OUT, file.replace(/\.svg$/, ".webp"));
  const buf = Buffer.from(dataUrl.split(",")[1], "base64");
  writeFileSync(out, buf);
  console.log(`${file.padEnd(32)} -> thumbs/${path.basename(out)}  ${(buf.length / 1024).toFixed(0)}KB`);
}

await browser.close();
server.close();
