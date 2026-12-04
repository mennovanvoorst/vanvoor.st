// The JSON-LD graph for vanvoor.st, in English and Dutch.
//
// Rule: everything here has to be visible on the page (see analysis/FACTS.md).
// Change the page first, then this file, then run `node tools/build.mjs`.
//
// @id conventions (copied from remcodegraaf.com and kevinvanoosteren.nl):
// - things on this site:   https://vanvoor.st/#name, pages as {page url}#profilepage
// - organisations that publish their own @id: reuse it exactly, so the graphs connect
//   (Reshift Digital is the same node on kieskeurig.nl, remcodegraaf.com and kevinvanoosteren.nl)
// - everything else gets an @id on this site, with url/sameAs to tell it apart

export const SITE = "https://vanvoor.st/";
export const PAGES = { en: SITE, nl: `${SITE}nl/` };
export const CREATED = "2026-10-30";

const id = (name) => ({ "@id": `${SITE}#${name}` });
const ref = (node) => ({ "@id": node["@id"] });

export function graph(lang, modified) {
  const t = (en, nl) => (lang === "nl" ? nl : en);
  const page = PAGES[lang];

  // Organisations, in the order the page names them.
  const peerpep = { "@type": "Organization", "@id": "https://peerpep.eu/#organisation", name: "PeerPep", url: "https://peerpep.eu/" };
  const kieskeurig = {
    "@type": "Organization",
    "@id": "https://www.kieskeurig.nl/#organization",
    name: "Kieskeurig.nl",
    url: "https://www.kieskeurig.nl",
    description: t("A Dutch price comparison site.", "Een Nederlandse prijsvergelijker."),
  };
  const comparigoFr = { "@type": "Organization", "@id": "https://www.comparigo.fr/#organization", name: "Comparigo.fr", url: "https://www.comparigo.fr" };
  const comparigoDe = { "@type": "Organization", "@id": "https://www.comparigo.de/#organization", name: "Comparigo.de", url: "https://www.comparigo.de" };
  const reshift = {
    "@type": "Organization",
    "@id": "https://www.reshift.nl/#organization",
    name: "Reshift Digital",
    url: "https://www.reshift.nl/",
    sameAs: ["https://www.wikidata.org/wiki/Q138496947"],
  };
  const kpn = { "@type": "Organization", ...id("kpn"), name: "KPN" };
  const ordina = { "@type": "Organization", ...id("ordina"), name: "Ordina" };
  const saxum = { "@type": "Organization", ...id("saxum"), name: "Saxum", url: "https://saxum.nl/" };
  const umcg = { "@type": "Hospital", ...id("umcg"), name: "UMC Groningen" };
  const tweakers = {
    "@type": "Organization",
    ...id("tweakers"),
    name: "Tweakers",
    description: t("One of the biggest tech sites in the Netherlands.", "Een van de grootste techsites van Nederland."),
  };
  const q4care = { "@type": "Organization", ...id("q4care"), name: "Q4Care", url: "https://q4care-opleidingen.nl/" };
  const hu = {
    "@type": "CollegeOrUniversity",
    ...id("hu"),
    name: t("HU University of Applied Sciences Utrecht", "Hogeschool Utrecht"),
    alternateName: t("Hogeschool Utrecht", "HU University of Applied Sciences Utrecht"),
    url: "https://www.hu.nl/",
    sameAs: ["https://www.wikidata.org/wiki/Q4372693"],
  };

  const me = id("me");

  // Work, weighted like the page: PeerPep and Kieskeurig first and fullest.
  const peerpepApp = {
    "@type": "MobileApplication",
    "@id": "https://peerpep.eu/#app",
    name: "PeerPep",
    description: t(
      "Group challenges for neighbourhoods, classes and clubs. Nobody wins alone, and the reward waits at the shop around the corner.",
      "Groepsuitdagingen voor buurten, klassen en clubs. Niemand wint alleen, en de beloning wacht bij de winkel om de hoek.",
    ),
    operatingSystem: "iOS, Android",
    installUrl: ["https://apps.apple.com/nl/app/peerpep/id1565322574", "https://play.google.com/store/apps/details?id=com.peerpep.peerpep"],
    publisher: ref(peerpep),
    contributor: me,
    keywords: ["React Native", "React", "TypeScript", "Figma"],
  };
  const kieskeurigSite = {
    "@type": "WebSite",
    "@id": "https://www.kieskeurig.nl/#website",
    name: "Kieskeurig.nl",
    url: "https://www.kieskeurig.nl",
    publisher: ref(kieskeurig),
    contributor: me,
  };
  const pipeline = {
    "@type": "CreativeWork",
    ...id("kieskeurig-pipeline"),
    name: t("New-product pipeline for Kieskeurig.nl", "Pijplijn voor nieuwe producten bij Kieskeurig.nl"),
    description: t(
      "About 2,000 retailer feeds, in different formats and languages, become one catalogue of more than 15 million products and 150 million prices. Rebuilt with LLMs turning messy feed data into actions: from a nightly batch of 100k that failed half the time to about 800k a day, at roughly 75% lower LLM cost.",
      "Zo'n 2.000 feeds van winkels, in verschillende formaten en talen, worden samen één catalogus van ruim 15 miljoen producten en 150 miljoen prijzen. Omgebouwd met LLM's die rommelige feeddata omzetten in acties: van een nachtelijke batch van 100k die de helft van de keren mislukte naar zo'n 800k per dag, tegen ongeveer 75% lagere LLM-kosten.",
    ),
    creator: me,
    sourceOrganization: ref(reshift),
    about: [ref(kieskeurig), ref(comparigoFr), ref(comparigoDe)],
    keywords: ["C#", "LLM", t("product feeds", "productfeeds"), t("product data pipeline", "productdatapijplijn")],
  };
  const kpnTools = {
    "@type": "CreativeWork",
    ...id("kpn-self-service"),
    name: t("Self-service tools for KPN", "Selfservicetools voor KPN"),
    description: t(
      "Self-service tools in the KPN app and website that connect to a customer's modem, so people can fix problems without calling support. Long, multi-step flows as StencilJS web components that read device data through an API.",
      "Selfservicetools in de KPN-app en op de website die verbinding maken met het modem van de klant, zodat mensen problemen zelf kunnen oplossen zonder de klantenservice te bellen. Lange flows met meerdere stappen als StencilJS-webcomponenten die via een API apparaatgegevens uitlezen.",
    ),
    contributor: me,
    funder: ref(kpn),
    sourceOrganization: [ref(ordina), ref(saxum)],
    temporalCoverage: "2021/2023",
    keywords: ["StencilJS", t("web components", "webcomponenten"), "Angular", "React", "Jest", "Cypress"],
  };
  const umcgTool = {
    "@type": "CreativeWork",
    ...id("umcg-treatment-advice"),
    name: t("Treatment advice for kidney patients", "Behandeladvies voor nierpatiënten"),
    description: t(
      "A tool that gives treatment advice for kidney patients. The React front end sends patient data to a data strategist's R models, through a Node service that runs them and stores the results so doctors can look them up later.",
      "Een tool die behandeladvies geeft voor nierpatiënten. De React-frontend stuurt patiëntgegevens naar de R-modellen van een datastrateeg, via een Node-service die ze draait en de uitkomsten opslaat, zodat artsen ze later kunnen terugzien.",
    ),
    contributor: me,
    funder: ref(umcg),
    sourceOrganization: ref(ordina),
    keywords: ["React", "Node.js", "R"],
  };
  const slnt = {
    "@type": "WebApplication",
    ...id("slnt-stream"),
    name: "SLNT.stream",
    description: t(
      "Watch YouTube in sync with your favourite Twitch streamer. Built with friends; offline now.",
      "Kijk YouTube synchroon met je favoriete Twitch-streamer. Gebouwd met vrienden; staat niet meer online.",
    ),
    contributor: me,
    temporalCoverage: "2020/2022",
    creativeWorkStatus: t("Offline", "Offline"),
    keywords: ["React", "Node.js", "WebSockets", t("Chrome extension", "Chrome-extensie"), "DigitalOcean", "NGINX", "Redis", "PostgreSQL"],
  };
  const repo = (name, en, nl) => ({
    "@type": "SoftwareSourceCode",
    "@id": `https://github.com/mennovanvoorst/${name}`,
    name,
    description: t(en, nl),
    codeRepository: `https://github.com/mennovanvoorst/${name}`,
    author: me,
    targetProduct: ref(slnt),
  });
  const repos = [
    repo("slnt-web", "SLNT.stream front end", "Frontend van SLNT.stream"),
    repo("slnt-node", "SLNT.stream backend", "Backend van SLNT.stream"),
    repo("slnt-twitch", "SLNT.stream Twitch bot", "Twitch-bot van SLNT.stream"),
    repo("slnt-youtube", "SLNT.stream YouTube bot", "YouTube-bot van SLNT.stream"),
  ];
  const q4carePortal = {
    "@type": "WebApplication",
    ...id("q4care-portal"),
    name: t("Q4Care course portal", "Q4Care-cursusportaal"),
    description: t(
      "A portal where course participants download their certificates and find course material. Front end, back end and the PDFs.",
      "Een portaal waar cursisten hun certificaten downloaden en lesmateriaal vinden. Frontend, backend en de pdf's.",
    ),
    creator: me,
    funder: ref(q4care),
  };

  const portrait = {
    "@type": "ImageObject",
    ...id("portrait"),
    url: `${SITE}me.jpg`,
    contentUrl: `${SITE}me.jpg`,
    width: 264,
    height: 264,
    caption: t("Portrait of Menno van Voorst", "Portret van Menno van Voorst"),
  };

  const person = {
    "@type": "Person",
    ...me,
    name: "Menno van Voorst",
    givenName: "Menno",
    familyName: "van Voorst",
    url: SITE,
    image: ref(portrait),
    email: "mailto:menno@vanvoor.st",
    jobTitle: "Product engineer",
    description: t(
      "Product engineer in Kortenhoef, near Hilversum. AI writes most of his code, so he goes further: into data and the people who use what he builds.",
      "Product engineer in Kortenhoef, bij Hilversum. AI schrijft het grootste deel van zijn code, dus gaat hij verder dan de code: data en de mensen die gebruiken wat hij bouwt.",
    ),
    address: { "@type": "PostalAddress", addressLocality: "Kortenhoef", addressCountry: "NL" },
    // Product engineer first (the title on the page), and still a developer: the page says
    // "the only developer", "across the whole stack", and lists the front ends and backends he built.
    hasOccupation: [
    {
      "@type": "Occupation",
      name: "Product engineer",
      description: t(
        "Builds products where tech, data and people all have to fit. AI writes most of the code; every step from listening to shipping and watching stays his.",
        "Bouwt producten waarin techniek, data en mensen allemaal in elkaar moeten passen. AI schrijft het grootste deel van de code; elke stap van luisteren tot live zetten en kijken blijft van hem.",
      ),
      occupationLocation: { "@type": "City", name: "Kortenhoef" },
      skills: ["Figma", t("UX design", "UX-design"), t("A/B testing", "A/B-testen"), t("Building software with AI", "Software bouwen met AI")],
    },
    {
      "@type": "Occupation",
      name: t("Software developer", "Softwaredeveloper"),
      description: t(
        "Works across the whole stack: front ends in React and TypeScript, backends in Node and C#, and the React Native app at PeerPep.",
        "Werkt over de hele stack: frontends in React en TypeScript, backends in Node en C#, en de React Native-app van PeerPep.",
      ),
      occupationLocation: { "@type": "City", name: "Kortenhoef" },
      skills: ["JavaScript", "TypeScript", "React", "React Native", "Next.js", "Astro", "Node.js", "C#", "StencilJS", "Jest", "Cypress", "PostgreSQL"],
    },
    ],
    worksFor: [ref(reshift), ref(peerpep)],
    memberOf: [
      {
        "@type": "OrganizationRole",
        roleName: t("Co-owner and developer", "Mede-eigenaar en developer"),
        startDate: "2020",
        description: t(
          "Designed the platform in Figma and built the web portal in React and TypeScript. Now the only developer, across the whole stack, including the React Native app.",
          "Ontwierp het platform in Figma en bouwde het webportaal in React en TypeScript. Inmiddels de enige developer, voor de hele stack, inclusief de React Native-app.",
        ),
        memberOf: ref(peerpep),
      },
      {
        "@type": "OrganizationRole",
        startDate: "2024",
        description: t(
          "Works on Kieskeurig.nl: built the front end and looks after the C# backend.",
          "Werkt aan Kieskeurig.nl: bouwde de frontend en beheert de C#-backend.",
        ),
        memberOf: ref(reshift),
      },
    ],
    alumniOf: [
      ref(hu),
      { "@type": "OrganizationRole", startDate: "2020", endDate: "2022", alumniOf: ref(ordina) },
      { "@type": "OrganizationRole", startDate: "2022", endDate: "2023", alumniOf: ref(saxum) },
      {
        "@type": "OrganizationRole",
        roleName: t("Intern", "Stagiair"),
        startDate: "2019",
        endDate: "2019",
        description: t(
          "In a UX team of four designers: wrote A/B tests in JavaScript and CSS on the live site and set up the team's Sketch library.",
          "In een UX-team van vier designers: schreef A/B-tests in JavaScript en CSS op de live site en zette de Sketch-library van het team op.",
        ),
        alumniOf: ref(tweakers),
      },
    ],
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      name: "Communication & Multimedia Design",
      credentialCategory: "degree",
      dateCreated: "2020",
      recognizedBy: ref(hu),
    },
    knowsAbout: [
      t("Software development", "Softwareontwikkeling"),
      t("Full-stack development", "Full-stack development"),
      t("Price comparison", "Prijsvergelijking"),
      t("Product feeds", "Productfeeds"),
      t("Product data pipelines", "Productdatapijplijnen"),
      t("Large language models (LLMs)", "Large language models (LLM's)"),
      t("Building software with AI", "Software bouwen met AI"),
      t("UX design", "UX-design"),
      t("A/B testing", "A/B-testen"),
      "JavaScript",
      "TypeScript",
      "React",
      "React Native",
      "Next.js",
      "Astro",
      "Node.js",
      "C#",
      "StencilJS",
      t("Web components", "Webcomponenten"),
    ],
    sameAs: ["https://www.linkedin.com/in/vanvoorst/", "https://github.com/mennovanvoorst", "https://www.instagram.com/potjemoes"],
    mainEntityOfPage: { "@id": `${page}#profilepage` },
  };

  const website = {
    "@type": "WebSite",
    "@id": `${SITE}#website`,
    url: SITE,
    name: "Menno van Voorst",
    inLanguage: ["en", "nl"],
    publisher: me,
    mainEntity: me,
  };

  const organisations = [peerpep, kieskeurig, comparigoFr, comparigoDe, reshift, kpn, ordina, saxum, umcg, tweakers, q4care, hu];
  const work = [peerpepApp, kieskeurigSite, pipeline, kpnTools, umcgTool, slnt, ...repos, q4carePortal];

  const profilePage = {
    "@type": "ProfilePage",
    "@id": `${page}#profilepage`,
    url: page,
    name: "Menno van Voorst · Product engineer",
    description: t(
      "Product engineer near Hilversum. AI writes most of my code, so I go further: into data and the people who use what I build.",
      "Product engineer vlak bij Hilversum. AI schrijft het grootste deel van mijn code, dus ga ik verder dan de code: data en de mensen die gebruiken wat ik bouw.",
    ),
    inLanguage: lang,
    isPartOf: ref(website),
    dateCreated: CREATED,
    dateModified: modified,
    primaryImageOfPage: ref(portrait),
    mainEntity: me,
    // Everything the page talks about, in page order.
    mentions: [ref(peerpep), ref(peerpepApp), ref(kieskeurig), ref(comparigoFr), ref(comparigoDe), ref(reshift), ref(pipeline), ref(kpn), ref(ordina), ref(saxum), ref(kpnTools), ref(umcg), ref(umcgTool), ref(tweakers), ref(slnt), ref(q4care), ref(q4carePortal), ref(hu)],
  };

  return {
    "@context": "https://schema.org",
    "@graph": [website, profilePage, person, portrait, ...organisations, ...work],
  };
}
