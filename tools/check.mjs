// node tools/check.mjs  (also run at the end of tools/build.mjs)
//
// Checks both pages: JSON-LD parses, every {"@id"} reference resolves inside the page's own graph,
// URLs in the data are links on the page (or on the short list below), organisation names are in
// the visible text, and canonical/hreflang/inLanguage/sameAs/rel=me agree. Exits 1 on any failure.

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

// URLs that are in the data but not linked on the page, and why that's fine.
const NOT_LINKED = {
  "https://vanvoor.st/me.jpg": "the portrait (og:image used to be this; apple-touch-icon still is)",
  "https://www.reshift.nl/": "Reshift Digital's own url, as kieskeurig.nl and both reference sites publish it",
  "https://www.wikidata.org/wiki/Q138496947": "Reshift Digital on Wikidata, as kevinvanoosteren.nl publishes it",
  "https://www.wikidata.org/wiki/Q4372693": "Hogeschool Utrecht on Wikidata, as remcodegraaf.com publishes it",
  "https://www.hu.nl/": "Hogeschool Utrecht's own site",
  "https://saxum.nl/": "Saxum's own site (confirmed by Menno)",
};
const URL_KEYS = new Set(["url", "sameAs", "installUrl", "codeRepository", "contentUrl"]);

const norm = (u) => u.replace(/\/$/, "");

export function check(root = join(dirname(fileURLToPath(import.meta.url)), "..")) {
  const failures = [];
  const fail = (page, msg) => failures.push(`${page}: ${msg}`);
  const pages = { "index.html": "en", "nl/index.html": "nl" };

  for (const [file, lang] of Object.entries(pages)) {
    const html = readFileSync(join(root, file), "utf8");
    const head = html.slice(0, html.indexOf("</head>"));
    const body = html.slice(html.indexOf("<body"));

    // JSON-LD parses
    const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
    if (blocks.length !== 1) fail(file, `expected 1 JSON-LD block, found ${blocks.length}`);
    let data;
    try {
      data = JSON.parse(blocks[0]);
    } catch (e) {
      fail(file, `JSON-LD does not parse: ${e.message}`);
      continue;
    }

    // Every node with an @id and a @type is a definition; every {"@id"} alone is a reference.
    const defined = new Map();
    const refs = [];
    const urls = [];
    (function walk(node, path) {
      if (Array.isArray(node)) return node.forEach((n, i) => walk(n, `${path}[${i}]`));
      if (!node || typeof node !== "object") return;
      const keys = Object.keys(node);
      if (node["@id"] && keys.length === 1) refs.push([node["@id"], path]);
      else if (node["@id"]) {
        if (defined.has(node["@id"])) fail(file, `@id defined twice: ${node["@id"]}`);
        defined.set(node["@id"], node);
      }
      for (const [k, v] of Object.entries(node)) {
        if (URL_KEYS.has(k)) [].concat(v).forEach((u) => urls.push([u, `${path}.${k}`]));
        walk(v, `${path}.${k}`);
      }
    })(data, "$");
    for (const [ref, path] of refs) if (!defined.has(ref)) fail(file, `unresolved @id ${ref} at ${path}`);

    // URLs in the data are visible links (or explained above).
    const hrefs = new Set([...body.matchAll(/href="([^"]+)"/g)].map((m) => norm(m[1])));
    const site = `https://vanvoor.st/${lang === "nl" ? "nl/" : ""}`;
    for (const [u, path] of urls) {
      if (u === "https://vanvoor.st/" || u === site || hrefs.has(norm(u)) || NOT_LINKED[u]) continue;
      fail(file, `${u} (${path}) is not linked on the page`);
    }

    // Organisation names appear in the visible text of this language.
    const other = lang === "en" ? "nl" : "en";
    const text = body
      .replace(new RegExp(`<(\\w+)[^>]*\\sdata-l="${other}"[^>]*>[\\s\\S]*?</\\1>`, "g"), "")
      .replace(/<[^>]+>/g, " ")
      .replace(/&amp;/g, "&");
    for (const node of defined.values()) {
      const types = [].concat(node["@type"]);
      if (!types.some((t) => /Organization|College|Hospital/.test(t))) continue;
      const names = [node.name, node.alternateName].filter(Boolean);
      if (!names.some((n) => text.includes(n))) fail(file, `organisation "${node.name}" is not in the ${lang} text`);
    }

    // Page-level agreement.
    const profile = data["@graph"].find((n) => n["@type"] === "ProfilePage");
    const person = data["@graph"].find((n) => n["@type"] === "Person");
    const htmlLang = html.match(/<html lang="(\w+)"/)?.[1];
    const canonical = head.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    if (htmlLang !== lang) fail(file, `<html lang="${htmlLang}">, expected ${lang}`);
    if (profile.inLanguage !== lang) fail(file, `ProfilePage.inLanguage is ${profile.inLanguage}`);
    if (canonical !== site) fail(file, `canonical is ${canonical}, expected ${site}`);
    if (profile.url !== site) fail(file, `ProfilePage.url is ${profile.url}`);
    if (person.mainEntityOfPage["@id"] !== profile["@id"]) fail(file, "Person.mainEntityOfPage is not this page");
    const og = (p) => head.match(new RegExp(`<meta property="${p}" content="([^"]+)"`))?.[1];
    if (og("og:url") !== site) fail(file, `og:url is ${og("og:url")}`);
    if (og("og:locale") !== (lang === "nl" ? "nl_NL" : "en_GB")) fail(file, `og:locale is ${og("og:locale")}`);
    const hreflang = Object.fromEntries([...head.matchAll(/<link rel="alternate" hreflang="([\w-]+)" href="([^"]+)"/g)].map((m) => [m[1], m[2]]));
    const want = { en: "https://vanvoor.st/", nl: "https://vanvoor.st/nl/", "x-default": "https://vanvoor.st/" };
    if (JSON.stringify(hreflang) !== JSON.stringify(want)) fail(file, `hreflang is ${JSON.stringify(hreflang)}`);
    const relMe = [...head.matchAll(/<link rel="me" href="([^"]+)"/g)].map((m) => m[1]).filter((u) => !u.startsWith("mailto:"));
    if (JSON.stringify(relMe.sort()) !== JSON.stringify([...person.sameAs].sort())) fail(file, "rel=me and Person.sameAs differ");
    for (const u of person.sameAs) if (!hrefs.has(norm(u))) fail(file, `sameAs ${u} is not a visible link`);
    if (/data-nl="|data-en="/.test(head) && file === "index.html" && /data-en="/.test(head)) fail(file, "English page has data-en values");

    console.log(`${file}: ${blocks.length} JSON-LD block, ${defined.size} nodes, ${refs.length} references, ${urls.length} URLs`);
  }

  // Sitemap lists both pages.
  const sitemap = readFileSync(join(root, "sitemap.xml"), "utf8");
  for (const loc of ["https://vanvoor.st/", "https://vanvoor.st/nl/"]) if (!sitemap.includes(`<loc>${loc}</loc>`)) failures.push(`sitemap.xml: missing ${loc}`);

  if (failures.length) {
    console.error(`\n${failures.length} problem(s):\n  ${failures.join("\n  ")}`);
    return false;
  }
  console.log("all checks passed");
  return true;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) process.exitCode = check() ? 0 : 1;
