// node tools/dist.mjs
// Copies only the files the site serves into dist/: the host publishes that folder, so the notes
// in analysis/, the tools and the README stay off the web. Cloudflare Pages runs this as its build command.

import { cpSync, existsSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const files = [
  "index.html", "nl", "404.html", "style.css", "script.js", "fonts", "me.jpg", "favicon.svg",
  "og.png", "og-nl.png", "robots.txt", "sitemap.xml", "llms.txt", "llms-full.txt",
];

rmSync(dist, { recursive: true, force: true });
for (const f of files) {
  if (!existsSync(join(root, f))) throw new Error(`missing ${f}`);
  cpSync(join(root, f), join(dist, f), { recursive: true });
}
console.log(`dist/: ${files.join(", ")}`);
