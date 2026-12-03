// node tools/og.mjs
// Renders tools/og.html to og.png (English) and og-nl.png (Dutch), 1200×630, with headless Chrome.
// Set CHROME to Chrome's path if it isn't found. The dino and clouds land somewhere new each time.

import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
// Playwright's headless shell renders at exactly --window-size; full Chrome on Windows may not.
const playwright = process.env.LOCALAPPDATA && join(process.env.LOCALAPPDATA, "ms-playwright");
const shells = playwright && existsSync(playwright)
  ? readdirSync(playwright).filter((d) => d.startsWith("chromium_headless_shell-")).sort().reverse()
      .map((d) => join(playwright, d, "chrome-headless-shell-win64", "chrome-headless-shell.exe"))
  : [];
const candidates = [
  process.env.CHROME,
  ...shells,
  process.env.LOCALAPPDATA && join(process.env.LOCALAPPDATA, "Google/Chrome/Application/chrome.exe"),
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);
const chrome = candidates.find((p) => existsSync(p));
if (!chrome) throw new Error("Chrome not found; set CHROME=/path/to/chrome");

// A throwaway profile, so a Chrome that is already open doesn't get in the way.
const profile = mkdtempSync(join(tmpdir(), "og-chrome-"));
for (const [lang, out] of [["en", "og.png"], ["nl", "og-nl.png"]]) {
  const url = `${pathToFileURL(join(root, "tools/og.html")).href}?lang=${lang}`;
  execFileSync(chrome, [
    "--headless=new",
    `--user-data-dir=${profile}`,
    "--no-first-run",
    "--disable-gpu",
    "--hide-scrollbars",
    "--force-device-scale-factor=1",
    "--window-size=1200,630",
    "--virtual-time-budget=1500",
    `--screenshot=${join(root, out)}`,
    url,
  ]);
  const png = readFileSync(join(root, out));
  const [w, h] = [png.readUInt32BE(16), png.readUInt32BE(20)];
  if (w !== 1200 || h !== 630) throw new Error(`${out} is ${w}×${h}, not 1200×630; try CHROME=/path/to/chrome-headless-shell`);
  console.log(`wrote ${out} (${w}×${h}) with ${chrome}`);
}
rmSync(profile, { recursive: true, force: true });
