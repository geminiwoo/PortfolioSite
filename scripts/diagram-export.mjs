// Exports Excalidraw notes from iCloud (System Design/) to public/diagrams/<Name>.svg,
// fonts embedded, no embedded scene: the same output as Excalidraw's "Export image → SVG".
//
// Usage:
//   node scripts/diagram-export.mjs            # every note whose SVG is missing or older than the note
//   node scripts/diagram-export.mjs --list     # only print what would be exported, and orphan SVGs
//   node scripts/diagram-export.mjs Redis MLOps  # these notes (base names), regardless of dates
//
// Notes are found anywhere under System Design/ (subfolders included) except the
// folders in EXCLUDE. Names must be unique across folders; the SVG is named after the
// note's base name. Needs Google Chrome (through playwright-core), as diagram-thumbs.mjs.

import { createServer } from "node:http";
import { readdirSync, readFileSync, writeFileSync, statSync, existsSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import * as esbuild from "esbuild";
import { chromium } from "playwright-core";

const SOURCE = path.join(os.homedir(), "Library/Mobile Documents/com~apple~CloudDocs/System Design");
const EXCLUDE = new Set(["IT Beginner", "DevOps Bootcamp", "DevSecOps", "Calyx Docs", "AWS SAA"]);
const OUT = path.join(process.cwd(), "public", "diagrams");
const PKG = path.join(process.cwd(), "node_modules", "@excalidraw", "excalidraw", "dist", "prod");

function findNotes(dir, rel = "") {
  const notes = [];
  for (const ent of readdirSync(dir, { withFileTypes: true })) {
    if (ent.isDirectory()) {
      if (!rel && EXCLUDE.has(ent.name)) continue;
      notes.push(...findNotes(path.join(dir, ent.name), path.join(rel, ent.name)));
    } else if (ent.name.endsWith(".excalidraw")) {
      notes.push({ name: ent.name.replace(/\.excalidraw$/, ""), rel: path.join(rel, ent.name), abs: path.join(dir, ent.name) });
    }
  }
  return notes;
}

const args = process.argv.slice(2);
const listOnly = args.includes("--list");
const names = args.filter((a) => !a.startsWith("--"));

const notes = findNotes(SOURCE);
const byName = new Map();
for (const n of notes) {
  if (byName.has(n.name)) throw new Error(`Duplicate note name "${n.name}": ${byName.get(n.name).rel} and ${n.rel}`);
  byName.set(n.name, n);
}

let todo;
if (names.length) {
  todo = names.map((name) => {
    const n = byName.get(name.replace(/\.(excalidraw|svg)$/, ""));
    if (!n) throw new Error(`No note named "${name}" under ${SOURCE}`);
    return n;
  });
} else {
  todo = notes.filter((n) => {
    const svg = path.join(OUT, `${n.name}.svg`);
    return !existsSync(svg) || statSync(n.abs).mtimeMs > statSync(svg).mtimeMs;
  });
}
todo.sort((a, b) => a.name.localeCompare(b.name));

for (const n of todo) {
  const svg = path.join(OUT, `${n.name}.svg`);
  console.log(`${existsSync(svg) ? "update" : "new   "}  ${n.rel}`);
}
// An SVG with no note left behind it: the note was renamed (look for a "new" line
// above) or deleted.
for (const f of readdirSync(OUT).filter((f) => f.endsWith(".svg")).sort()) {
  if (!byName.has(f.replace(/\.svg$/, ""))) console.log(`orphan  public/diagrams/${f} (no note of that name: renamed or deleted?)`);
}
if (listOnly || !todo.length) {
  if (!todo.length) console.log("Nothing to export.");
  process.exit(0);
}

// Excalidraw's export code, bundled for the browser. Fonts are fetched from
// EXCALIDRAW_ASSET_PATH, which the local server below serves from the package.
const bundle = await esbuild.build({
  stdin: {
    contents: `
      import { exportToSvg, restore } from "@excalidraw/excalidraw";
      window.exportNote = async (json) => {
        const data = restore(JSON.parse(json), null, null);
        const svg = await exportToSvg({
          elements: data.elements.filter((e) => !e.isDeleted),
          appState: { ...data.appState, exportBackground: true, exportEmbedScene: false },
          files: data.files,
          exportPadding: 24, // matches the earlier exports from the Excalidraw app
        });
        return new XMLSerializer().serializeToString(svg);
      };`,
    resolveDir: process.cwd(),
    loader: "js",
  },
  bundle: true,
  format: "esm",
  platform: "browser",
  write: false,
  minify: true,
  logLevel: "error",
  loader: { ".css": "empty", ".woff2": "empty" },
  define: { "process.env.NODE_ENV": '"production"', "process.env": "{}" },
});
const js = bundle.outputFiles[0].contents;

const server = createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (p === "/") {
    res.writeHead(200, { "content-type": "text/html" }).end("<!doctype html><title>export</title>");
  } else if (p === "/export.js") {
    res.writeHead(200, { "content-type": "text/javascript" }).end(js);
  } else {
    const file = path.join(PKG, path.normalize(p));
    if (!file.startsWith(PKG + path.sep) || !existsSync(file)) return res.writeHead(404).end();
    res.writeHead(200, { "content-type": file.endsWith(".woff2") ? "font/woff2" : "application/octet-stream" }).end(readFileSync(file));
  }
}).listen(0, "127.0.0.1");
await new Promise((r) => server.once("listening", r));
const origin = `http://127.0.0.1:${server.address().port}`;

const browser = await chromium.launch({ channel: "chrome" });
const context = await browser.newContext();
// Nothing leaves the machine: fonts come from the package, not the CDN.
await context.route("**/*", (route) =>
  route.request().url().startsWith(origin + "/") ? route.continue() : route.abort(),
);
const page = await context.newPage();
page.on("pageerror", (e) => console.error("page error:", e.message));
await page.goto(origin + "/");
await page.evaluate(async (origin) => {
  window.EXCALIDRAW_ASSET_PATH = origin + "/";
  await import(origin + "/export.js");
}, origin);

for (const n of todo) {
  const markup = await page.evaluate((json) => window.exportNote(json), readFileSync(n.abs, "utf8"));
  const out = path.join(OUT, `${n.name}.svg`);
  writeFileSync(out, markup);
  console.log(`${n.name.padEnd(28)} -> public/diagrams/${n.name}.svg  ${(markup.length / 1024).toFixed(0)}KB`);
}

await browser.close();
server.close();
