# Structured data: remcodegraaf.com vs kevinvanoosteren.nl vs vanvoor.st

Fetched 2026-12-02. Raw JSON-LD, pretty-printed, one file per page: [`jsonld/`](jsonld/).

| File | Page |
|---|---|
| `remcodegraaf.com_en_home.jsonld.json` | https://remcodegraaf.com/ (3 blocks) |
| `remcodegraaf.com_nl_home.jsonld.json` | https://remcodegraaf.com/nl (3 blocks) |
| `remcodegraaf.com_en_method.jsonld.json` | https://remcodegraaf.com/method |
| `remcodegraaf.com_nl_methode.jsonld.json` | https://remcodegraaf.com/nl/methode |
| `kevinvanoosteren.nl_nl_home.jsonld.json` | https://www.kevinvanoosteren.nl/ (1 `@graph`) |
| `kevinvanoosteren.nl_en_home.jsonld.json` | https://www.kevinvanoosteren.nl/en/ (1 `@graph`) |
| `vanvoor.st_live_home.jsonld.json` | https://vanvoor.st/ as deployed (old copy: "Software engineer & product builder") |
| `vanvoor.st_repo_home.jsonld.json` | `index.html` on `content/voice-rewrite` (new copy, old JSON-LD) |
| `kieskeurig.nl_home.jsonld.json`, `comparigo.fr_home.jsonld.json`, `peerpep.eu_home.jsonld.json` | Organisations named on my page, fetched to reuse their own `@id`s |

Pages fetched: every page in each site's navigation and sitemap. Remco: 4 (EN/NL × home/method). Kevin: 2 (NL/EN home; all navigation is in-page anchors). vanvoor.st: 1.
Not fetched: reshift.nl refused the request; I didn't retry with a disguised client. Kieskeurig/Comparigo publish the same Reshift `@id` anyway.

**llms.txt / llms-full.txt: none of the three sites has one** (all 404). Kevin's server returns its HTML 404 page with status 404.

---

## 1. Side by side

### 1a. Page-level machine signals

| Property | remcodegraaf.com | kevinvanoosteren.nl | vanvoor.st (repo) |
|---|---|---|---|
| Languages | EN default + NL | NL default + EN | EN default + NL |
| **URL per language** | `/` and `/nl`, `/method` and `/nl/methode` | `/` and `/en/` | **one URL**, NL is `display:none` until JS switches |
| `<html lang>` | per page | per page | `en`, changed by JS |
| `rel=canonical` | self, per language | self, per language | `https://vanvoor.st/` |
| `hreflang` in `<head>` | en, nl, x-default=EN | nl, en, x-default=NL | **none** |
| hreflang in sitemap (`xhtml:link`) | yes, all 3 per URL | yes, all 3 per URL | **no**; 1 URL, lastmod 2026-10-30 (stale) |
| sitemap extras | changefreq, priority | lastmod with time | lastmod only |
| robots.txt | allow all + Sitemap | allow all + Sitemap | allow all + Sitemap (same) |
| `<title>` | "Name, Role of Org" | "Name, Role Org" | "Name · Product engineer" |
| meta description | per language | per language | EN in HTML, NL swapped in by JS |
| `meta author` | method pages only | yes | yes |
| og:type | `profile` / `article` | `profile` | `profile` |
| og:image | 1200×630 per language (`og.jpg`, `og-nl.jpg`) | 1200×630 | **264×264** `me.jpg` |
| og:locale + `og:locale:alternate` | both | locale only | `en_GB` only |
| `profile:first_name/last_name` | – | yes | yes |
| twitter:card | `summary_large_image` + creator | `summary_large_image` | `summary` |
| **`<link rel="me">`** | – | LinkedIn, Wikidata, Crunchbase | **none** |
| Visible "profiles" section | – (links in footer/press) | `#profielen` "Where to find me" | links in "Say hi" |
| Visible career timeline | `#story` (years + role + org) | `#loopbaan` (years + org) | "Work" list (years + org) |
| Visible press section | `#press` (dated list) | `#media` | – (none, and none to add) |
| Speaking section | `#speaking` | – | – |
| llms.txt | – | – | – |

### 1b. JSON-LD architecture

| Property | remcodegraaf.com | kevinvanoosteren.nl | vanvoor.st (repo) |
|---|---|---|---|
| Container | 3 separate `<script>` blocks (WebSite, ProfilePage+Person, founded orgs `@graph`) | **one `@graph`** | one block, nested |
| `WebSite` | `#website`, inLanguage `[en,nl]`, publisher + mainEntity → `#person` | `#website`, inLanguage `[nl,en]`, publisher → `#person` | **missing** |
| `ProfilePage` @id | `/#profilepage`, `/nl#profilepage` (per language URL) | `/#profilepage`, `/en/#profilepage` | no @id |
| ProfilePage props | url, name, inLanguage, isPartOf, dateCreated, dateModified, primaryImageOfPage, mainEntity | same + description | url, mainEntity |
| `Person` @id | `https://remcodegraaf.com/#person` (same on every page and language) | `https://www.kevinvanoosteren.nl/#person` (same on both) | `https://vanvoor.st/#me` |
| Person → page back-link | – | `mainEntityOfPage` → profilepage | – |
| Portrait | `ImageObject` `#portrait` 800×800, used by `image` and `primaryImageOfPage` | `ImageObject` `#portrait` 800×800 + caption | plain URL string, 264×264, not shown on page |
| name parts | givenName, familyName, alternateName | givenName, familyName | – |
| jobTitle | "Managing Director" | "Managing Director" | "Product engineer" |
| `hasOccupation` | – | – | – |
| description | long EN bio, **EN on the NL page too** | per language | EN only |
| Location | `workLocation` Place + PostalAddress (city, region, country) | – | `address` PostalAddress (Kortenhoef, NL) |
| nationality / gender / knowsLanguage | yes / yes / `[nl,en,fr]` | – | – |
| `worksFor` | Reshift (`@id`, url) | Reshift (`@id`, url, Wikidata sameAs) | Reshift (name only, no @id) |
| Past employers | `alumniOf` → `OrganizationRole` {roleName, startDate, endDate, alumniOf → Organization} | – (career is on the page only) | – |
| Side roles | – | `memberOf` → `OrganizationRole` {roleName, startDate, memberOf → Organization} | – |
| Education | `alumniOf` EducationalOrganization (+ Wikidata sameAs) **and** `hasCredential` EducationalOccupationalCredential | – | `alumniOf` CollegeOrUniversity "Hogeschool Utrecht" (not on page) |
| `knowsAbout` | 11 × `{"@type":"Thing","name":…}` | 9 plain strings | 12 plain strings |
| Projects / founded orgs | separate `@graph` of Organizations with own-domain `@id` (`https://zoom.nl/#organization`, `https://skystatus.pro/#org`…), each `founder` → `#person` | top-level Organizations (`https://wijntripje.nl/#organization`) with `founder` → `#person`, `parentOrganization`, Wikidata sameAs, foundingDate | – |
| `subjectOf` | 16 × NewsArticle/AboutPage/WebPage (press) | 12 × NewsArticle (+ publisher Organization) + AboutPage | – |
| `performerIn` | 2 Events (talks) | – | – |
| `sameAs` | 9 (LinkedIn, GitHub, Crunchbase, Twitter, author pages) | 3 (LinkedIn, Wikidata, Crunchbase) | 2 (LinkedIn, GitHub) |
| Article pages | `Article` `#article`, author/publisher → `#person`, mainEntityOfPage WebPage isPartOf `#website`, `about` Things | – | – |
| dateCreated / dateModified | yes | yes | – |

### 1c. @id conventions

| Pattern | Remco | Kevin | Organisations' own sites |
|---|---|---|---|
| Site-level node | `{origin}/#website`, `/#person`, `/#portrait` | same | `{origin}/#website`, `/#organization` |
| Page-level node | `{page-url}#profilepage`, `{page-url}#article` | `{page-url}#profilepage` | `{origin}/#webpage` |
| Third-party entity | `{their-origin}/#organization` or `/#org` (made up) | `{their-origin}/#organization`, people as `{their-origin}/#firstname-lastname` | – |
| Shared entity | `https://www.reshift.nl/#organization` | `https://www.reshift.nl/#organization` | Kieskeurig + Comparigo publish the same Reshift `@id` |

**Graph connection points that exist today** (published by the organisations themselves):

| Entity | `@id` | url | Published by |
|---|---|---|---|
| Reshift Digital | `https://www.reshift.nl/#organization` | `https://www.reshift.nl/` | kieskeurig.nl, comparigo.*, Remco, Kevin (Kevin adds `sameAs` Wikidata `Q138496947`) |
| Kieskeurig B.V. (legal entity) | `https://www.kieskeurig.nl/#legal-entity` | – | kieskeurig.nl, parent → Reshift |
| Kieskeurig.nl | `https://www.kieskeurig.nl/#organization` | `https://www.kieskeurig.nl` (no trailing slash) | kieskeurig.nl, parent → `#legal-entity` |
| Comparigo.fr / .de | `https://www.comparigo.fr/#organization`, `https://www.comparigo.de/#organization` | `https://www.comparigo.fr` | comparigo.*, parent → Kieskeurig B.V. |
| PeerPep | `https://peerpep.eu/#organisation` (British spelling!) | `https://peerpep.eu/` | peerpep.eu (name "Peerpep", legalName "Peerpep B.V.") |
| PeerPep app | `https://peerpep.eu/#app` (MobileApplication) | `https://app.peerpep.eu` | peerpep.eu, installUrl = the same App Store / Google Play links I show |
| HU Utrecht | no @id; `sameAs` `https://www.wikidata.org/wiki/Q4372693`, name "HU University of Applied Sciences Utrecht" | – | Remco |

Tweakers, KPN, Ordina, Saxum, UMC Groningen, Q4Care: no shared `@id` in either reference (q4care-opleidingen.nl and tweakers.net publish no JSON-LD).

---

## 2. Patterns worth copying

1. **One Person, one `@id`, everywhere.** `{origin}/#person`, defined once in full, referenced as `{"@id": …}` from WebSite (`publisher`, `mainEntity`), ProfilePage (`mainEntity`) and any article (`author`). Both references do this. Keep my existing `https://vanvoor.st/#me` rather than renaming to `#person`: it's already live and possibly cached. Changing it gains nothing.
2. **WebSite + ProfilePage + Person + ImageObject quartet**, with `isPartOf`, `primaryImageOfPage` and dates. Kevin's single `@graph` is easier to keep consistent than Remco's three blocks. Copy Kevin's container, Remco's richness.
3. **`mainEntityOfPage` back-link** Person → ProfilePage (Kevin).
4. **Reuse other people's `@id`s verbatim** for shared organisations, and model the hierarchy they publish (Kieskeurig.nl → Kieskeurig B.V. → Reshift). For me, Kieskeurig, Comparigo, Reshift and PeerPep all already have published `@id`s. That's four free graph connections, two of them into Kevin's and Remco's graphs.
5. **Past roles as `OrganizationRole`** with `roleName`, `startDate`, `endDate` (Remco's `alumniOf` pattern). It is the only way to put years on an employer in schema.org. Current roles via `worksFor` (both).
6. **Projects as top-level graph nodes with their own `@id`**, linked back to `#person` (Remco: `founder`; for my projects the honest property is `contributor`/`creator`, since I didn't found them).
7. **Education as both `alumniOf` and `hasCredential`** (Remco). Only if the content supports it, see questions.
8. **knowsAbout as objects** (Remco's `Thing` objects) allows later linking to Wikidata via `sameAs` per topic. Plain strings (Kevin) are fine too. Either way, use the page's own words.
9. **Separate URL per language, with hreflang in `<head>` and in the sitemap, `inLanguage` on each page node, `WebSite.inLanguage` as an array**, and a per-language `description` (Kevin; Remco keeps the EN bio on the NL page, which is a small mistake not to copy).
10. **`<link rel="me">`** for every confirmed profile (Kevin). It costs nothing and is read by IndieWeb tools, Mastodon verification and some crawlers.
11. **A visible "profiles" list** that matches `sameAs` (Kevin's `#profielen`).
12. **1200×630 OG image per language** + `summary_large_image` (both).
13. **The JSON-LD mirrors visible sections**: Remco's `alumniOf` roles are his `#story` timeline, `subjectOf` is his `#press` list, `performerIn` is his `#speaking`; Kevin's `memberOf` is his `#nevenfuncties`. That's the "nothing in the data that isn't on the page" rule, done well.

Not to copy (no matching facts on my page): `subjectOf` press, `performerIn` talks, `nationality`, `gender`, Wikidata/Crunchbase, `founder` relations, `Article` pages.

---

## 3. Gaps on vanvoor.st

Severity: 🔴 structural, 🟠 missing entity/connection, 🟡 polish.

| # | Gap | Fix (in step 3) |
|---|---|---|
| G1 🔴 | **Dutch content has no URL of its own.** It's `display:none` unless JS picks NL, and Google renders with an EN locale, so the Dutch half is effectively not indexed as Dutch. No hreflang is possible with one URL. | Add `/nl/` as a real page (see Q1), hreflang en/nl/x-default in `<head>` and sitemap, NL JSON-LD with `inLanguage: "nl"`. |
| G2 🔴 | **Live site still serves the old copy and JSON-LD** ("Software engineer & product builder"). | Deploy after this branch (not part of this task). |
| G3 🔴 | JSON-LD claims facts that are **not on the page**: "Hogeschool Utrecht", "Affiliate marketing", paraphrased knowsAbout. | Rebuild from FACTS.md only. |
| G4 🟠 | No `WebSite` node, no `@id` on ProfilePage, no dates, no `isPartOf`, no `mainEntityOfPage`. | Kevin-style `@graph`. |
| G5 🟠 | `worksFor` Reshift has no `@id`/url, so it's disconnected from the Reshift graph that Kieskeurig, Remco and Kevin share. | `@id: https://www.reshift.nl/#organization`. |
| G6 🟠 | Kieskeurig, Comparigo, PeerPep (+ app), KPN, Ordina, Saxum, Tweakers, UMCG, Q4Care, SLNT.stream: **none are entities**. My page's main content (the work list) is invisible to machines. | Organizations with reused `@id`s, `OrganizationRole` timeline, projects as `SoftwareApplication`/`MobileApplication`/`WebApplication`/`CreativeWork`. |
| G7 🟠 | No `hasOccupation`. | `Occupation` "Product engineer" (+ skills), wording per Q3. |
| G8 🟡 | No `<link rel="me">`. | Add for confirmed profiles. |
| G9 🟡 | Portrait is 264×264, not on the page, plain string in JSON-LD. Google wants ≥ 1200 px wide for large previews; ImageObject `@id` pattern missing. | `ImageObject #portrait` (Q5); bigger OG image is optional, needs an asset from you. |
| G10 🟡 | `og:locale:alternate` missing; NL OG tags don't exist (one URL). | Solved by G1. |
| G11 🟡 | sitemap `lastmod` 2026-10-30 is stale. | Update, add hreflang alternates. |
| G12 🟡 | No llms.txt. Neither reference has one either, so there's no structure to copy. | Write one to the llmstxt.org spec (Q8). |
| G13 🟡 | `knowsAbout` strings don't match the page's words. | Use terms that literally appear on the page. |

---

## 4. Proposed graph for step 3 (for review, not built yet)

```
WebSite  https://vanvoor.st/#website          inLanguage [en, nl], publisher/mainEntity → #me
ProfilePage https://vanvoor.st/#profilepage   (EN)  isPartOf #website, mainEntity #me, inLanguage en
ProfilePage https://vanvoor.st/nl/#profilepage (NL) isPartOf #website, mainEntity #me, inLanguage nl
Person   https://vanvoor.st/#me
  ├ hasOccupation  Occupation "Product engineer" (skills from FACTS §7)
  ├ worksFor       https://www.reshift.nl/#organization           (Reshift Digital, 2024–)
  ├ worksFor?      https://peerpep.eu/#organisation                (2020–, Q2)
  ├ alumniOf       OrganizationRole → Ordina (2020–2022)
  ├ alumniOf       OrganizationRole → Saxum (dates Q4)
  ├ alumniOf       OrganizationRole "Intern" → Tweakers (2019)
  ├ alumniOf       EducationalOrganization (Q6) + hasCredential? (Q6)
  ├ address        Kortenhoef, NL
  ├ knowsAbout     terms from FACTS §7
  └ sameAs         LinkedIn, GitHub (+ Q7)
Organization https://www.kieskeurig.nl/#organization  parentOrganization → https://www.kieskeurig.nl/#legal-entity → reshift
Organization https://www.comparigo.fr/#organization, …de  (sister sites, as on my page)
MobileApplication https://peerpep.eu/#app   contributor → #me, publisher → peerpep.eu/#organisation
CreativeWork/SoftwareApplication per project:
  https://vanvoor.st/#kieskeurig-product-pipeline   (LLM pipeline, about → kieskeurig)
  https://vanvoor.st/#kpn-self-service              (sponsor/funder? KPN, via Ordina/Saxum)
  https://vanvoor.st/#umcg-kidney-treatment-advice  (for UMC Groningen, via Ordina)
  https://vanvoor.st/#slnt-stream                   (WebApplication, with friends, 2020–2022)
  https://vanvoor.st/#q4care-portal                 (WebApplication, freelance, for Q4Care)
```
Project `@id`s use **my** origin (they're my descriptions of my work), except where the owner already publishes one (PeerPep app). Ordering and depth of each node follow the page: PeerPep and Kieskeurig get the most properties, Q4Care the least.
