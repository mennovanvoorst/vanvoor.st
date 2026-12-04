# FACTS.md: what vanvoor.st says about Menno

The only source of truth for the structured data. Taken from commit `0da191a`
("Rewrite the site copy around who I am, not where I work"), the tip of
`content/voice-rewrite` (identical to `main`).

The site is **one URL** (`https://vanvoor.st/`). Every text appears twice in
`index.html`, as `data-l="en"` and `data-l="nl"`. JavaScript chooses which one
shows. The 404 page holds no facts about Menno. So "both languages" means the
EN and NL halves of the same page. Every fact below appears in both unless
marked otherwise.

`L123` = line 123 of `index.html` on that commit.

Status:
- ✅ stated on the page, usable as is
- ⚠️ on the page but open to interpretation (see "Questions")
- ❌ not on the page (only in the old JSON-LD, meta tags or elsewhere): do not use without confirmation

---

## 1. Identity

| # | Fact | EN wording | NL wording | Where | |
|---|---|---|---|---|---|
| 1.1 | Name: Menno van Voorst | "Menno van Voorst" (h1) | same | header, L82; `<title>` L6 | ✅ |
| 1.2 | Given name Menno, family name "van Voorst" | `profile:first_name` / `profile:last_name` | – | `<head>` L23–24 | ✅ |
| 1.3 | Goes by "Menno" | "I'm Menno, and I build things." | "Ik ben Menno, en ik bouw dingen." | intro, L90–91 | ✅ |
| 1.4 | Portrait exists at `https://vanvoor.st/me.jpg` (264×264) | og:image, og:image:alt "Portrait of Menno van Voorst" | – | `<head>` L18–21 | ⚠️ Used only in OG/apple-touch-icon. **Not shown on the page anymore** (removed in e18940f). |
| 1.5 | Own website: https://vanvoor.st/ | canonical, og:url | – | L8, L14 | ✅ |

## 2. Location

| # | Fact | EN | NL | Where | |
|---|---|---|---|---|---|
| 2.1 | Lives/works in Kortenhoef | "Product engineer in Kortenhoef, near Hilversum." | "Product engineer in Kortenhoef, bij Hilversum." | header, L83–84 | ✅ |
| 2.2 | Near Hilversum | same sentence; meta description "near Hilversum" | NL description in script.js L802 "bij Hilversum" | L7, L83–84 | ✅ |
| 2.3 | Country: Netherlands | implied by Kortenhoef/Hilversum and "Dutch price comparison site" | – | L83, L133 | ⚠️ implied, not written |
| – | Province (Noord-Holland), municipality (Wijdemeren) | – | – | not on page | ❌ |

## 3. Role, occupation and positioning

| # | Fact | EN | NL | Where | |
|---|---|---|---|---|---|
| 3.1 | Occupation: **Product engineer** | "Product engineer in Kortenhoef…"; title "Menno van Voorst · Product engineer" | "Product engineer in Kortenhoef…" | L6, L83–84 | ✅ |
| 3.2 | Tagline | "Code used to be my puzzle. AI solved it. So I found bigger ones." | "Code was mijn puzzel. AI loste hem op. Nu zoek ik grotere puzzels." | lead, L87–88; og:description L17 | ✅ |
| 3.3 | Meta description | "Product engineer near Hilversum. AI writes most of my code, so I go further: into data and the people who use what I build." | "Product engineer vlak bij Hilversum. AI schrijft het grootste deel van mijn code, dus ga ik verder dan de code: data en de mensen die gebruiken wat ik bouw." | L7; script.js L802 | ✅ |
| 3.4 | Wrote first code at twelve | "I wrote my first code at twelve." | "…toen ik twaalf was." | intro, L90–91 | ✅ (no birth year, so no birthDate) |
| 3.5 | "Half a UX'er" | "graduated in 2020 as half a UX'er" | "afstudeerde als halve UX'er" | intro, L90–91 | ✅ |
| 3.6 | Uses AI for most of the coding; reviews what AI makes and decides what stays | "AI took over the typing. Every step of the loop is still mine… I review what it makes and decide what stays." | "AI nam het typwerk over… Ik controleer wat eruit komt en beslis wat blijft." | How I work, L194–195 | ✅ |
| 3.7 | Works beyond code: data, users | "I go further than the code: into data, into what people actually do with what I make." | "…ik duik in data en in wat mensen echt doen met wat ik maak." | intro, L93–94 | ✅ |
| 3.8 | "I build for people." | "I build for people. Get that right, and the rest follows." | "Ik bouw voor mensen…" | intro, L99–100 | ✅ |
| 3.9 | Way of working: listen → sketch → build → ship → watch → repeat | loop | luisteren → schetsen → bouwen → live zetten → kijken → herhalen | How I work, L177–192 | ✅ |
| 3.10 | Works best close to users; figures things out independently; speaks up; attention to empty states and error messages | | | How I work, L200–201 | ✅ |

### Interests ("What I like to work on", L102–118)
1. Bigger puzzles than code: products where tech, data and people all have to fit.
2. Things that serve something bigger, like a neighbourhood pulling something off together.
3. Messy data made useful: a heap of feeds that don't agree.
4. Close to users: data says what they do, talking to them says why.
5. Testing over arguing, with people curious about how AI changes building.

## 4. Work history (section "Work" / "Werk", L120–154)

Order on the page = how the content weights it: PeerPep, Kieskeurig.nl, KPN, Ordina, Tweakers.

| # | Entry | Period | Relationship as written | What he did (on the page) | Links on the page | |
|---|---|---|---|---|---|---|
| 4.1 | **PeerPep** | "2020 – now" / "2020 – nu" | "Now I'm the only developer, working directly with the owner across the whole stack" | Group challenges for neighbourhoods, classes and clubs; reward at the shop around the corner. Shapes: bikes with sensors → portal for people working from home → app. Designed the platform in **Figma**, built the web portal in **React** and **TypeScript**, now the React Native app as well. Lesson: built their own idea of how people should connect without watching how they actually do. | https://peerpep.eu/, App Store https://apps.apple.com/nl/app/peerpep/id1565322574, Google Play https://play.google.com/store/apps/details?id=com.peerpep.peerpep | ⚠️ employment type unknown (employee / freelance / partner?) |
| 4.2 | **Kieskeurig.nl**, at **Reshift Digital** | "2024 – now, at Reshift Digital" | Employer = Reshift Digital (implied by "at"); product = Kieskeurig.nl | Dutch price comparison site with sister sites **Comparigo.fr** and **Comparigo.de**. ~2,000 retailer feeds → one catalogue of 15M+ products and 150M prices. Built the **front end**, looks after the **C# backend**. Rebuilt the new-product pipeline with **LLMs** turning messy feed data into actions: nightly batch of 100k that failed half the time → ~800k/day at ~75% lower LLM cost. | https://www.kieskeurig.nl/, https://www.comparigo.fr/, https://www.comparigo.de/ | ✅ (job title at Reshift not stated) |
| 4.3 | **KPN** (client) | "2021 – 2023, via Ordina and Saxum" | Client, through employers/agencies Ordina and Saxum | Self-service tools in the KPN app and website that connect to the customer's modem. Multi-step flows as **StencilJS** web components reading device data via an API, incl. polling until the modem is back online. Migrated older tools from **Angular** and **React** to StencilJS, each with **Jest** and **Cypress** tests. | none | ⚠️ split between Ordina and Saxum years not stated |
| 4.4 | **Ordina** | "2020 – 2022" | Employer (implied: consultancy that placed him at KPN and UMCG) | For **UMC Groningen**: tool giving treatment advice for kidney patients. React front end → Node service that runs a data strategist's **R** models and stores results so doctors can look them up later. | none | ⚠️ "employer" implied, not stated |
| 4.5 | **Saxum** | 2022 – 2023 ("via Ordina and Saxum (2022 – 2023)", added after C10) | Employer that outsourced him to KPN | – | none | ✅ |
| 4.6 | **Tweakers** | "2019, internship" / "2019, stage" | Internship | UX team of four designers at "one of the biggest tech sites in the Netherlands". Wrote **A/B tests** in JavaScript and CSS on the live site. Learned that users and data can disagree and both are right. Set up the team's **Sketch** library. | none | ✅ |
| 4.7 | **UMC Groningen** | – | Client of Ordina | see 4.4 | none | ✅ (as client) |

## 5. On the side ("On the side" / "Daarnaast", L156–172)

| # | Entry | Period | Relationship | What | Links | |
|---|---|---|---|---|---|---|
| 5.1 | **SLNT.stream** | "2020 – 2022, with friends" | Side project with friends | Watch YouTube in sync with your favourite Twitch streamer. React front end, Node backend, **WebSockets**, Twitch login, a **Chrome extension** that puts the player on the Twitch page, chat commands. Ran on **DigitalOcean** with **NGINX**, **Redis**, **PostgreSQL**. | none (no URL; presumably offline) | ✅ |
| 5.2 | **Q4Care** | "freelance" (no dates) | Freelance client | Portal where course participants download certificates and find course material. Built front end, back end and the PDFs. | https://q4care-opleidingen.nl/ | ✅ |

## 6. Education

| # | Fact | EN | NL | Where | |
|---|---|---|---|---|---|
| 6.1 | Studied **Communication & Multimedia Design** in **Utrecht** | "Later I studied Communication & Multimedia Design in Utrecht and became half a UX'er." | "Later studeerde ik Communication & Multimedia Design in Utrecht…" | intro, L90–91 | ✅ |
| – | Institution name (Hogeschool Utrecht / HU) | – | – | **not on the page**. Only in the old JSON-LD (L45). | ❌ |
| – | Graduated / degree / years | – | – | not on page | ❌ |

## 7. Skills and topics (as named on the page)

**Languages/frameworks**: JavaScript, TypeScript, React, Next.js, Astro, Node (L197); C# (L133, L197); React Native (L127); StencilJS, Angular (L139); R (models, L145, not written by him); CSS (L151).
**Testing**: Jest, Cypress (L139); A/B testing (L151).
**Design tools**: Figma (L127), Sketch (L151).
**Infra**: WebSockets, DigitalOcean, NGINX, Redis, PostgreSQL (L163). Chrome extension (L163).
**Domains** ("e-commerce" is **not** claimed as Menno's expertise, see C11): price comparison / product feeds / product data pipelines (Kieskeurig entry and How I work), data (L93, L111), LLMs (L133), AI-assisted development (L194), UX (L90, L151), user research ("talking to them", L114), web components (L139).
**Stack attitude**: "I'm not attached to one stack… happy to work wherever the problem is." (L197)

## 8. Contact and profiles

| # | Fact | Where | |
|---|---|---|---|
| 8.1 | Email: menno@vanvoor.st | Say hi, L206–207 (mailto link) | ✅ |
| 8.2 | LinkedIn: https://www.linkedin.com/in/vanvoorst/ | Say hi, L206–207 | ✅ (visible link) |
| 8.3 | GitHub: https://github.com/mennovanvoorst | Say hi, L206–207 | ✅ (visible link) |
| 8.4 | Open to coffee chats about building, AI, messy data | Say hi, L206–207 | ✅ |
| – | Any other profile (X, Mastodon, Bluesky, Wikidata, Crunchbase…) | not on page | ❌ |

## 9. Site facts

| # | Fact | Source | |
|---|---|---|---|
| 9.1 | Languages: English (default) and Dutch, on one URL | `<html lang="en">`, `data-l`, script.js L798–826 | ✅ |
| 9.2 | First published 2026-10-30 (first commit of index.html) | git log | ✅ (for dateCreated) |
| 9.3 | Last content change 2026-12-02 | commit 0da191a | ✅ (for dateModified) |
| 9.4 | No cookies | footer, L211–212 | ✅ |

---

## Claims in the current JSON-LD (L30–58) that the page no longer supports

| Claim | Problem |
|---|---|
| `alumniOf: Hogeschool Utrecht` (CollegeOrUniversity) | Page only says "in Utrecht". The institution is not named. |
| `knowsAbout: "Affiliate marketing"` | Not mentioned anywhere on the page. |
| `knowsAbout: "Product design"`, `"Data pipelines"`, `"UX design"`, `"Software engineering"` | Close to the copy, but these are paraphrases (the page says "pipeline", "UX'er", "build"). Can be reworded to match. |
| `description: "Product engineer who builds across tech, e-commerce, data and people…"` | Paraphrase, fine in spirit, but EN only. |
| `worksFor: Reshift Digital` with no @id/url | Correct per L132, but disconnected from the Reshift graph. |
| `image: me.jpg` | The photo is no longer visible on the page. |
| `address.addressLocality: Kortenhoef` | ✅ matches L83. |

---

## Confirmed by Menno (2026-12-03), and where they now show on the page

Each of these was added to the copy, in both languages, so the structured data can say it.

| # | Fact | Change on the page (EN / NL) | Used in the data as |
|---|---|---|---|
| C1 | Separate Dutch address is fine | new page `/nl/` (generated from `index.html`) | `nl/#profilepage`, hreflang, sitemap |
| C2 | PeerPep is Menno's company together with the majority owner (he has the smaller stake) | "Now I'm co-owner and the only developer, working directly with the majority owner…" / "Inmiddels ben ik mede-eigenaar en de enige developer, en werk ik direct samen met de meerderheidsaandeelhouder…" | `worksFor` PeerPep, `memberOf` OrganizationRole "Co-owner and developer", since 2020 |
| C3 | Official title at Reshift is "AI developer", **not to be used** | none | `jobTitle` and `hasOccupation` stay "Product engineer"; the Reshift role has no `roleName` |
| C4 | Ordina and Saxum were both employers; they outsourced him to KPN. Saxum: https://saxum.nl/ | none ("via Ordina and Saxum" already there) | `alumniOf` OrganizationRole Ordina 2020–2022, Saxum (no dates), KPN work `sourceOrganization` both |
| C5 | `me.jpg` may be used as the portrait; a 1200×630 dino share image is fine | none | `ImageObject #portrait`; `og.png` / `og-nl.png` as og:image |
| C6 | Studied CMD at Hogeschool Utrecht, graduated 2020 | "…at Hogeschool Utrecht and graduated in 2020 as half a UX'er." / "…aan de Hogeschool Utrecht, waar ik in 2020 afstudeerde als halve UX'er." | `alumniOf` HU (Remco's name + Wikidata Q4372693), `hasCredential` 2020 |
| C7 | Instagram: https://www.instagram.com/potjemoes | "…find me on LinkedIn, GitHub and Instagram." / "…op LinkedIn, GitHub en Instagram." | `sameAs`, `rel="me"` |
| C8 | llms.txt and llms-full.txt wanted | none | `/llms.txt`, `/llms-full.txt` |
| C10 | Saxum: 2022 – 2023 | KPN date line: "2021 – 2023, via Ordina and Saxum (2022 – 2023)" / "…via Ordina en Saxum (2022 – 2023)" | Saxum OrganizationRole 2022–2023 |
| C11 | Position as product engineer, not e-commerce (2026-12-04) | "e-commerce"/"commerce" removed from the meta description, the intro and "Bigger puzzles than code" (EN + NL). Kieskeurig's own description is unchanged. | knowsAbout drops only "E-commerce" (price comparison, product feeds and product data pipelines stay); descriptions follow the copy |
| C12 | Still a developer: make software development explicit (2026-12-04) | none; the page already says "the only developer", "across the whole stack" and lists front ends and backends he built | second `hasOccupation` "Software developer" (NL "Softwaredeveloper") with the stack as skills; knowsAbout adds Software development, Full-stack development; `jobTitle` stays "Product engineer" |
| C9 | SLNT.stream is offline; code on GitHub (slnt-web front end, slnt-node backend, slnt-twitch and slnt-youtube bots; all public) | "It's offline now, but the code is on GitHub: the front end, the backend and the Twitch and YouTube bots." (linked) / "Het staat niet meer online, maar de code staat op GitHub: …" | `WebApplication #slnt-stream`, 4 × `SoftwareSourceCode` |

## Still open

- ~~Saxum years~~: 2022 – 2023, confirmed by Menno and now on the page ("via Ordina and Saxum (2022 – 2023)").
- Reused from the reference sites without asking (veto if you like): Wikidata Q138496947 for Reshift Digital (from Kevin) and Q4372693 for Hogeschool Utrecht (from Remco). Both checked on Wikidata. You have no Wikidata item of your own, and none is used.
