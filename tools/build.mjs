// node tools/build.mjs
//
// index.html is the page you edit. This script, with no dependencies:
//   1. writes the English JSON-LD into index.html (from tools/structured-data.mjs)
//   2. writes nl/index.html: the same page, with Dutch <head> values, Dutch JSON-LD and <html lang="nl">
//   3. writes sitemap.xml with both addresses and their hreflang alternates
//   4. writes llms-full.txt: the whole page as Markdown, English and Dutch
//   5. runs tools/check.mjs
// Commit what it writes; the host still just serves files.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { graph, PAGES } from "./structured-data.mjs";
import { check } from "./check.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => readFileSync(join(root, f), "utf8");
const write = (f, s) => {
  mkdirSync(dirname(join(root, f)), { recursive: true });
  writeFileSync(join(root, f), s);
  console.log(`wrote ${f}`);
};

// The date the content last changed. Pass one to keep it (node tools/build.mjs 2026-12-03), else today.
const modified = process.argv[2] || new Date().toLocaleDateString("sv-SE");

const START = "<!-- structured-data:";
const END = "<!-- /structured-data -->";
function withJsonLd(html, lang) {
  const a = html.indexOf(START);
  const b = html.indexOf(END);
  if (a < 0 || b < 0) throw new Error("structured-data markers not found in index.html");
  const lineEnd = html.indexOf("\n", a) + 1;
  const json = JSON.stringify(graph(lang, modified), null, 2).replace(/</g, "\\u003c").replace(/\n/g, "\n    ");
  return `${html.slice(0, lineEnd)}    <script type="application/ld+json">\n    ${json}\n    </script>\n    ${html.slice(b)}`;
}

function replaceOnce(s, from, to) {
  if (s.split(from).length !== 2) throw new Error(`expected exactly one ${JSON.stringify(from.slice(0, 60))}`);
  return s.replace(from, () => to);
}

// 1. English
const en = withJsonLd(read("index.html"), "en");
write("index.html", en);

// 2. Dutch
let nl = withJsonLd(en, "nl");
nl = replaceOnce(nl, "<!doctype html>\n", "<!doctype html>\n<!-- Generated from index.html by tools/build.mjs. Edit index.html, not this file. -->\n");
nl = replaceOnce(nl, '<html lang="en">', '<html lang="nl">');
// <meta content="EN" data-nl="NL"> becomes <meta content="NL" data-en="EN">; same for href.
nl = nl.replace(/<(meta|link)\b([^>]*?)\s(content|href)="([^"]*)"([^>]*?)\sdata-nl="([^"]*)"/g, (_, tag, pre, attr, enValue, mid, nlValue) => `<${tag}${pre} ${attr}="${nlValue}"${mid} data-en="${enValue}"`);
if (/data-nl="/.test(nl.slice(0, nl.indexOf("</head>")))) throw new Error("a data-nl in <head> was not swapped; put content/href before data-nl");
nl = replaceOnce(nl, '<a class="lang" href="nl/" hreflang="nl" aria-label="Bekijk in het Nederlands">', '<a class="lang" href="../" hreflang="en" aria-label="Switch to English">');
// Relative paths (style.css, fonts/…) are one folder up from /nl/.
nl = nl.replace(/\b(href|src)="(?![a-z][a-z0-9+.-]*:|\/|#|\.\.\/)([^"]+)"/gi, '$1="../$2"');
write("nl/index.html", nl);

// 3. Sitemap
const alternates = `
    <xhtml:link rel="alternate" hreflang="en" href="${PAGES.en}"/>
    <xhtml:link rel="alternate" hreflang="nl" href="${PAGES.nl}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${PAGES.en}"/>`;
write(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${Object.values(PAGES)
  .map((loc) => `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${modified}</lastmod>${alternates}\n  </url>`)
  .join("\n")}
</urlset>
`,
);

// 4. llms-full.txt
const entities = { amp: "&", "#39": "'", quot: '"', ldquo: "“", rdquo: "”", bdquo: "„", nbsp: " ", rarr: "→", lt: "<", gt: ">" };
const decode = (s) => s.replace(/&([#\w]+);/g, (m, e) => entities[e] ?? m);
const inline = (s) =>
  decode(
    s
      .replace(/<a [^>]*href="([^"]+)"[^>]*>(.*?)<\/a>/g, "[$2]($1)")
      .replace(/<\/?b\b[^>]*>/g, "**")
      .replace(/<[^>]+>/g, "")
      .replace(/\s+/g, " ")
      .trim(),
  );

function markdown(html, lang) {
  let main = html.slice(html.indexOf("<main>"), html.indexOf("</main>"));
  main = main.replace(/<div class="toggles">[\s\S]*?<\/div>/, "").replace(/<svg[\s\S]*?<\/svg>/g, "");
  // Keep this language: drop the other one's elements, unwrap this one's.
  const other = lang === "en" ? "nl" : "en";
  main = main.replace(new RegExp(`<(\\w+)[^>]*\\sdata-l="${other}"[^>]*>[\\s\\S]*?</\\1>`, "g"), "");
  const out = [];
  const blocks = main.match(/<(h1|h2|p|li)\b[^>]*>[\s\S]*?<\/\1>/g) || [];
  for (const block of blocks) {
    const tag = block.match(/^<(\w+)/)[1];
    if (tag === "h1") continue; // the name is already the document title
    if (tag === "h2") out.push(`### ${inline(block)}`);
    else if (tag === "li") {
      const [, name = "", when = "", rest = ""] = block.match(/<b>([\s\S]*?)<\/b>\s*<small>([\s\S]*?)<\/small>([\s\S]*)<\/li>/) || [];
      out.push(`#### ${inline(name)} (${inline(when)})\n\n${inline(rest)}`);
    } else out.push(inline(block));
  }
  return out.join("\n\n");
}

write(
  "llms-full.txt",
  `# Menno van Voorst

> Product engineer in Kortenhoef, near Hilversum (the Netherlands). The full text of https://vanvoor.st/, in English and in Dutch. Generated from the page; the page is the source.

## English (https://vanvoor.st/)

${markdown(en, "en")}

## Nederlands (https://vanvoor.st/nl/)

${markdown(en, "nl")}
`,
);

// 5. Checks
process.exitCode = check(root) ? 0 : 1;
