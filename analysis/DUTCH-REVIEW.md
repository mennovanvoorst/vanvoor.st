# Dutch copy review: tick what you want

From a native-level review of every Dutch text on the site (2026-12-03). Tick `[x]` the ones to apply, leave the rest. I'll make each change everywhere it appears (page, structured data, llms-full.txt) and rebuild.

**Applied 2026-12-03:** every meaning, grammar and literal item below (ticked). The taste items are left as you wrote them. Earlier: tagline "Nu zoek ik grotere puzzels" (page, og:description, og-nl.png), "halve UX'er", "meerderheidsaandeelhouder".

Labels: **meaning** = says something else than the English · **grammar** = incorrect Dutch · **literal** = translated word for word, a Dutch reader notices · **taste** = fine as is, the suggestion just sounds more natural.

## Head and summaries

- [x] **meaning** Meta description (also the Dutch ProfilePage description in the structured data)
  - now: *Product engineer bij Hilversum. AI schrijft het meeste van mijn code, dus ik ga verder: e-commerce, data en de mensen die gebruiken wat ik bouw.*
  - new: *Product engineer vlak bij Hilversum. AI schrijft het grootste deel van mijn code, dus ga ik verder dan de code: e-commerce, data en de mensen die gebruiken wat ik bouw.*
  - "bij Hilversum" on its own reads like an employer; "het meeste van" is an anglicism; "ik ga verder:" means "I continue".
- [x] **literal** Person description in the structured data (same fix, third person)
  - now: *…AI schrijft het meeste van zijn code, dus hij gaat verder: de e-commerce in, de data in, en de mensen die gebruiken wat hij bouwt.*
  - new: *…AI schrijft het grootste deel van zijn code, dus gaat hij verder dan de code: e-commerce, data en de mensen die gebruiken wat hij bouwt.*

## Intro

- [ ] **taste** *de puzzel waar ik van hield* → *de puzzel die ik het leukst vond*
- [x] **literal** Second paragraph
  - now: *Ik kon erom treuren, of ik kon het gebruiken. Ik koos voor gebruiken. Nu bouw ik dingen die ik alleen nooit had kunnen maken, en ga ik verder dan de code: de e-commerce in, de data in, en in wat mensen echt doen met wat ik maak.*
  - new: *Daar kon ik om treuren, of ik kon het gebruiken. Ik koos voor dat laatste. Nu bouw ik dingen die ik in mijn eentje nooit had kunnen maken, en ga ik verder dan de code: ik duik in e-commerce, in data en in wat mensen echt doen met wat ik maak.*
  - "Ik koos voor gebruiken" is clipped; "alleen" can mean "only"; "de e-commerce in" is word for word.
- [x] **grammar** *AI kan de code schrijven. Het `voelt niet aan welke keuze klopt`.* → *AI kan de code schrijven. Het kan niet `aanvoelen welke keuze klopt`.* (backticks = highlight)

## Waar ik graag aan werk

- [x] **meaning** *Producten waarin techniek, commerce, data en mensen allemaal moeten kloppen.* → *…allemaal in elkaar moeten passen.* (people don't "kloppen"; also in the Occupation description)
- [x] **literal** *Dingen die iets groters dienen.* → *Dingen die bijdragen aan iets groters.*
- [x] **literal** *Rommelige data die bruikbaar wordt. Een stapel feeds die het niet met elkaar eens zijn? Mooi.* → *Rommelige data bruikbaar maken. Een berg feeds die elkaar tegenspreken? Mooi.*
- [x] **grammar** *Met ze praten vertelt me waarom.* → *Een gesprek vertelt me waarom.*
- [ ] **taste** *Testen in plaats van discussiëren.* → *Liever testen dan discussiëren.*

## Werk

- [x] **literal** PeerPep, end of entry
  - now: *…de enige developer, en werk ik direct samen met de meerderheidsaandeelhouder, over de hele stack, inclusief de React Native-app…*
  - new: *…de enige developer. Ik werk direct samen met de meerderheidsaandeelhouder en doe de hele stack, inclusief de React Native-app…*
  - "over de hele stack" hangs on the wrong word. (Structured data: "over de hele stack" → "voor de hele stack".)
- [x] **meaning** *Een Nederlandse vergelijkingssite* → *Een Nederlandse prijsvergelijker* ("price" got lost; also the Kieskeurig.nl description in the structured data)
- [x] **grammar** *front end* / *back end* → *frontend* / *backend* (Kieskeurig and Q4Care entries, plus two structured-data descriptions; the page already writes "React-frontend", "C#-backend")
- [ ] **taste** *pijplijn* → *pipeline* (Kieskeurig entry, "Bij Kieskeurig schrijf ik ook C# voor de pipeline voor productdata", the structured-data name "Pipeline voor nieuwe producten van Kieskeurig.nl" and the knowsAbout term "Pipelines voor productdata")
- [x] **literal** KPN: *Ik maakte van ontwerpen voor lange flows met meerdere stappen StencilJS-webcomponenten.* → *Ontwerpen voor lange flows met meerdere stappen zette ik om in StencilJS-webcomponenten.*
- [x] **literal** KPN: *en gaf ik ze allemaal Jest- en Cypress-tests.* → *en schreef ik voor elk ervan Jest- en Cypress-tests.*
- [ ] **taste** Tweakers: *wat heel wat ontwerpdiscussies beslechtte* → *wat heel wat ontwerpdiscussies de wereld uit hielp*

## Ernaast

- [x] **literal** Heading *Ernaast* → *Daarnaast* (on its own "ernaast" reads as "next to it" or "wrong guess")

## Zo werk ik

- [x] **meaning** Loop *bijhouden* → *kijken* ("bijhouden" is keeping records; "watch" is seeing how it's used; also in the Occupation description)
- [x] **meaning** *Ik zet AI overal in:* → *Ik zet AI bij elke stap in:* (the English says "at each one")
- [x] **literal** *Nu AI veel van het typwerk doet* → *Nu AI een groot deel van het typwerk doet*
- [ ] **taste** *die zelden in een ticket komen* → *die zelden in een ticket belanden*

## Zeg hallo

- [ ] **taste** Heading *Zeg hallo* → *Zeg eens hallo*
- [x] **literal** *Zin om over iets hiervan te praten?* → *Zin om hier eens over te praten?*
- [x] **literal** *of vind me op LinkedIn…* → *of je vindt me op LinkedIn…*

## Structured data only

- [ ] **taste** knowsAbout *Large language models (LLM's)* → *Grote taalmodellen (LLM's)*

## 404 page and easter eggs

- [x] **literal** *Wat hier woonde is nu een fossiel. Of het heeft nooit bestaan. Lastig te zeggen met dinosaurussen.* → *Wat hier woonde, is nu een fossiel. Of het heeft nooit bestaan. Bij dinosaurussen weet je dat maar nooit.*
- [x] **literal** Dino line in script.js *…nog steeds hier* → *…ik ben er nog*

## Checked and fine

Spelling of all compounds (React Native-app, C#-backend, KPN-app, StencilJS-webcomponenten, Jest- en Cypress-tests, A/B-tests, Sketch-library, Chrome-extensie, LLM's, pdf's…), the „developer" quote marks, the date lines, the other headings, luisteren / schetsen / bouwen / live zetten / herhalen, the footer, the 404 title and heading, the other easter-egg lines, theme labels, and most structured-data descriptions (Tweakers, HU, PeerPep app, KPN, UMCG, SLNT, repos, Q4Care, roles).
