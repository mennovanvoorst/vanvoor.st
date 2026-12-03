// node tools/banner.mjs [out-dir]
// Renders tools/banner.html to a LinkedIn banner (1584×396): linkedin-banner.png (Dutch) and
// linkedin-banner-en.png (English), in out-dir (default: the current folder). Not part of the site.
// Set CHROME to Chrome's path if it isn't found.

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join, resolve } from "node:path";

const W = 1584;
const H = 396;
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = resolve(process.argv[2] || ".");
mkdirSync(outDir, { recursive: true });

// Same search as tools/og.mjs: Playwright's headless shell renders at exactly --window-size.
const playwright = process.env.LOCALAPPDATA && join(process.env.LOCALAPPDATA, "ms-playwright");
const shells = playwright && existsSync(playwright)
  ? readdirSync(playwright).filter((d) => d.startsWith("chromium_headless_shell-")).sort().reverse()
      .map((d) => join(playwright, d, "chrome-headless-shell-win64", "chrome-headless-shell.exe"))
  : [];
const chrome = [
  process.env.CHROME,
  ...shells,
  process.env.LOCALAPPDATA && join(process.env.LOCALAPPDATA, "Google/Chrome/Application/chrome.exe"),
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean).find((p) => existsSync(p));
if (!chrome) throw new Error("Chrome not found; set CHROME=/path/to/chrome");

const profile = mkdtempSync(join(tmpdir(), "banner-chrome-"));
for (const [lang, name] of [["nl", "linkedin-banner.png"], ["en", "linkedin-banner-en.png"]]) {
  const out = join(outDir, name);
  execFileSync(chrome, [
    "--headless=new",
    `--user-data-dir=${profile}`,
    "--no-first-run",
    "--disable-gpu",
    "--hide-scrollbars",
    "--force-device-scale-factor=1",
    `--window-size=${W},${H}`,
    "--virtual-time-budget=1500",
    `--screenshot=${out}`,
    `${pathToFileURL(join(root, "tools/banner.html")).href}?lang=${lang}`,
  ]);
  const png = readFileSync(out);
  const [w, h] = [png.readUInt32BE(16), png.readUInt32BE(20)];
  if (w !== W || h !== H) throw new Error(`${name} is ${w}×${h}, not ${W}×${H}; try CHROME=/path/to/chrome-headless-shell`);
  console.log(`wrote ${out}`);
}
rmSync(profile, { recursive: true, force: true });
