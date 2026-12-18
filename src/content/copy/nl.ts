import type { Copy } from "./types";

// Getoond in de FAQ. Aanpassen als je planning verandert.
const availability = "Ik heb op dit moment ruimte voor nieuwe projecten.";

export const nl: Copy = {
  role: "Senior full-stack engineer",
  seo: {
    title: "Daniels Haitovs · Freelance full-stack developer voor e-commerce (EU)",
    description:
      "Senior freelance full-stack developer in Riga voor e-commerce in de EU: Magento 2, Next.js, NestJS, Stripe, iDEAL en BLIK. Vaste prijs of € 80 per uur.",
    keywords: [
      "freelance full-stack developer", "Magento 2 developer", "Next.js developer", "NestJS developer",
      "Stripe koppeling", "iDEAL koppeling", "BLIK betalingen", "headless commerce", "e-commerce developer EU",
      "freelance developer Letland", "freelance developer Riga", "BigCommerce developer", "checkout probleem oplossen",
    ],
  },
  nav: { home: "home", work: "Werk", services: "Diensten", faq: "FAQ", hire: "Inhuren", linkedin: "LinkedIn-profiel", language: "Taal" },
  hero: {
    eyebrow: "Freelance · Riga, Letland · in heel de EU",
    h1Extra: "freelance developer voor e-commerce, Magento 2, Next.js en betalingen",
    left: "Senior full-stack",
    right: "Gebouwd voor productie",
    sub: "Checkouts, betalingen en koppelingen die blijven werken als er echt geld doorheen gaat.",
    cta: "Gratis laten bekijken",
    seeWork: "Bekijk het werk",
  },
  features: [
    { icon: "card", lines: ["Betalingen &", "checkout"] },
    { icon: "stack", lines: ["Headless", "commerce"] },
    { icon: "node", lines: ["ERP &", "marktplaatsen"] },
    { icon: "bolt", lines: ["High-load", "Node.js"] },
  ],
  intro:
    "Zeven jaar webshops, betaalstromen en platforms, in Nederland, Letland en het Verenigd Koninkrijk. Headless commerce, Stripe, ERP- en marktplaatssynchronisatie, NestJS-services onder belasting.",
  outro: "Als er echt geld doorheen gaat, moet het werken. Ik zorg dat het werkt.",
  bigWord: "Het moet werken",
  bigWordScale: 0.85,
  stage: {
    label: "Illustratie van een mobiele checkout",
    checkout: "Afrekenen",
    items: "2 artikelen",
    card: "Kaart",
    synced: "Webhook ontvangen · bestelling gesynchroniseerd",
    pay: "Betaal",
    localMethods: "Lokale methodes",
    stock: "Voorraad · 3 magazijnen",
    underLoad: "p95 onder belasting",
    order: "Bestelling",
  },
  work: {
    heading: "Geselecteerd werk",
    sub: "Systemen die ik heb ontworpen, gebouwd en draaiende heb gehouden, met echte bestellingen en echt geld.",
    ownHeading: "Eigen producten",
    ownSub: "Producten die ik zelf ontwerp en bouw, met AI waar het helpt.",
  },
  cases: [
    {
      meta: "Fintech-betaalgateway · Riga · 2025–nu",
      title: "Een betaalgateway, stabiel onder belasting",
      body: "Een betaalgateway die 10 transacties per seconde verwerkt, en groeit, van crashgevoelig naar stabiel gebracht. Een tabel van 4 miljoen rijen geïndexeerd en gecachet, traag werk naar BullMQ en Redis verplaatst met pub/sub en een dead-letter queue, een callback-inbox gebouwd, en stress- en penetratietests, logging en meer dan 10 koppelingen toegevoegd.",
      result: "Belangrijkste query van 20 s naar 0,4 s; 10 callbacks verwerkt in minder dan 3 ms",
    },
    {
      meta: "Nederlandse fabrikant · 7 landen · 2022–2025",
      title: "Van Magento naar headless BigCommerce",
      body: "Meegewerkt aan de overstap naar headless BigCommerce van een fabrikant die verkoopt in Nederland, Duitsland, Frankrijk, Spanje, Italië, Polen en het Verenigd Koninkrijk, plus via Amazon in elk van die landen. NestJS-services en koppelingen gebouwd en onderhouden voor bestellingen, klanten, kortingen, marketing, Amazon-kanalen, Stripe, DHL en B2B-partners.",
      result: "Duizenden bestellingen per dag van 14 storefronts naar productie, zonder handmatige stappen",
    },
    {
      meta: "Modewinkel · Riga · 2023–nu",
      title: "Headless Magento gekoppeld aan een ERP",
      body: "Verantwoordelijk voor de architectuur van een headless Magento 2-webshop op ScandiPWA. Een ERP gekoppeld en handmatig bijgewerkte voorraad vervangen door één automatische synchronisatie over magazijnen en Farfetch, Miinto, Koongo en Moneo, samen met seizoensproducten, campagnes, attributen, SEO, rapportages en B2B-feeds.",
      result: "Honderdduizenden SKU's gesynchroniseerd, geen handmatige voorraadupdates",
    },
    {
      meta: "Magento-bureau · Riga · 2021",
      title: "Drie Magento 2-merkwebshops in een jaar",
      body: "Full-stack werk aan de webshops van B&B Italia, Scarpe&Scarpe en Aspesi: front-end, back-end en koppelingen in multi-store-opzetten met meerdere thema's. Eigen modules gebouwd, de admin uitgebreid en plug-ins van derden aangepast aan elk merk.",
      result: "Drie internationale merkwebshops gelanceerd in één jaar",
    },
    {
      meta: "Startup voor reisboekingen · Riga · 2025",
      title: "Platform voor reisboekingen",
      body: "Van begin tot eind een Next.js-platform gebouwd om reispakketten te zoeken, te filteren en te boeken, gekoppeld aan de Waavo-API voor reisaanbod en Paysera-betalingen voor realtime boekingen.",
      result: "Van zoeken tot betaalde boeking in één flow, gebouwd voor SEO",
    },
    {
      meta: "Bedrijf voor waterputboringen · Riga · 2026",
      title: "Leadsite met online afspraken",
      body: "De Next.js-site van het bedrijf van begin tot eind onderzocht, ontworpen en gebouwd, met een REST-API voor het boeken van afspraken, automatische bevestigingsmails, en tracking met Google Analytics en Search Console.",
      result: "SEO-score 100/100 bij de lancering",
    },
  ],
  products: [
    {
      meta: "Eigen product · in ontwikkeling · 2023–nu",
      title: "Commerce- en ERP-platform",
      body: "Een platform waarmee een bedrijf in een paar klikken een B2B- en B2C-webshop opzet, met ERP, magazijn, verkoop en boekhouding ingebouwd. Alleen ontworpen en gebouwd: NestJS-services voor de gateway, gebruikers en rollen, audit en catalogus, een Next.js-werkomgeving, multi-tenancy, MFA, mTLS tussen services, idempotente requests en betrouwbare messaging via RabbitMQ.",
      result: "Architectuur, back-end, UI, infrastructuur en monitoring, alles solo gebouwd",
    },
    {
      meta: "Eigen product · AI · 2026",
      title: "AI-boekhoudassistent",
      body: "Een boekhouddienst met ingebouwde AI die suggesties en advies geeft over privé- en bedrijfsinkomsten en over financiële regels volgens de Letse wet. Importeert bankafschriften uit PDF-, Excel- en Word-bestanden, houdt de gegevens op de computer van de eigenaar en logt in met een authenticator-app.",
      result: "Werkend prototype, 196 commits in zes weken",
    },
    {
      meta: "Eigen product · AI · 2026",
      title: "AI-tradingwerkstation",
      body: "Leest financieel nieuws zodra het verschijnt, beoordeelt het met Claude (met een trefwoord-fallback) en combineert het met technische indicatoren tot koop-, verkoop- of houdadviezen. Vergelijkt strategieën op elk symbool en stuurt orders via REST naar Interactive Brokers, achter risicolimieten, orderpreviews, een noodstop en een auditlog. Een mens keurt elke order goed.",
      result: "Simulator-, paper- en live-modus; 246 commits in twee weken",
    },
  ],
  numbers: [
    ["7", "jaar in e-commerce en fintech"],
    ["50x", "snellere belangrijkste query op een tabel van 4 miljoen rijen in een betaalgateway"],
    ["14", "storefronts in 7 landen, bestellingen naar productie zonder handmatige stappen"],
    ["3", "Magento-merkwebshops gelanceerd in één jaar: B&B Italia, Aspesi, Scarpe&Scarpe"],
  ],
  about: {
    heading: "Hoi, ik ben Daniels",
    photoAlt: "Portret van Daniels Haitovs",
    paragraphs: [
      "Ik ben senior full-stack engineer in Riga. Ik begon in 2019 met het testen van grote Magento-webshops bij Scandiweb en bouwde daarna Magento 2-webshops voor merken als B&B Italia en Aspesi bij 77Agency, onderdeel van de Jakala-groep.",
      "In 2022 verhuisde ik binnen een maand naar Nederland om bij Goedgemerkt te beginnen, waar ik meewerkte aan het headless commerce-platform, NestJS-services en koppelingen voor een fabrikant die in de hele EU en het Verenigd Koninkrijk verkoopt. Nu leid ik de architectuur van de headless Magento-webshop van PlazaFashionStore en neem ik klantwerk aan via mijn eigen bedrijf.",
      "Ik lever op AI-snelheid met het oordeel van een senior: Claude en andere LLM's schrijven, reviewen en testen elke dag met me mee, en niets gaat live zonder mijn eigen review en beveiligingschecks. Als een klant het nodig heeft, bouw ik ook LLM-functies in producten.",
      "Ik weet niet alles. Als ik tegen een probleem aanloop dat ik niet begrijp, ga ik door tot ik het heb uitgezocht.",
    ],
  },
  servicesSection: {
    heading: "Diensten",
    sub: "Vaste prijzen voor kleine klussen, een vaste offerte voor grotere projecten, of een senior per uur.",
    start: "Start",
  },
  services: [
    {
      title: "Lokale betaalmethodes",
      body: "Je webshop verzendt naar het buitenland, maar accepteert alleen kaarten. Ik voeg toe wat shoppers in elk land verwachten.",
      points: ["iDEAL, Bancontact, BLIK, P24, Klarna", "Ingericht via Stripe", "Van begin tot eind getest, terugbetalingen inbegrepen"],
      hot: true,
    },
    {
      title: "Checkout- en koppelingsproblemen",
      body: "Mislukte betalingen, kapotte checkoutstappen, gemiste webhooks, ERP- of verzendsyncs die uit de pas lopen.",
      points: ["Diagnose en oplossing", "Magento 2, BigCommerce, headless", "Schriftelijke uitleg van de oorzaak"],
    },
    {
      title: "Senior extra capaciteit",
      body: "Een senior voor bureaus en productteams waarvan de backlog sneller groeit dan het team.",
      points: ["Magento 2, PHP, NestJS, Next.js", "In jouw repo en proces", "Eerst een kleine betaalde testopdracht"],
    },
  ],
  price: { from: (eur) => `vanaf € ${eur}`, hourly: (eur) => `€ ${eur} per uur` },
  contact: {
    stepsHeading: "Hoe een opdracht verloopt",
    sendHeading: "Stuur me het probleem",
    note: "Ik werk in het Engels.",
    copyEmail: "E-mail kopiëren",
    copied: "Gekopieerd",
    book: "Plan een gesprek van 15 minuten",
    faqHeading: "FAQ",
  },
  steps: [
    ["Gratis check", "Stuur het probleem en een link. Ik vertel je wat er mis is."],
    ["Vaste offerte", "Prijs en opleverdatum voordat er iets begint."],
    ["Oplevering", "Meestal binnen een week, getest op jouw systeem."],
    ["Factuur", "Een factuur in EUR van mijn Letse bedrijf, betaald zodra het werkt."],
  ],
  faq: [
    ["Kun je deze week beginnen?", `Ja. ${availability} Stuur het probleem en een link, en ik antwoord binnen een dag met een vaste prijs of een tijdsinschatting.`],
    ["Wat houdt de gratis check in?", "Ik bekijk de webshop of codebase op het probleem dat je beschrijft en vertel je wat er mis is en wat de oplossing inhoudt. Jij beslist of we verdergaan; de check kost niets."],
    ["Met welke platforms werk je?", "Mijn productie-ervaring ligt bij Magento 2, BigCommerce en headless webshops op Next.js, met NestJS-services, Stripe en verzend- en ERP-koppelingen. Gebruik je iets anders, vertel me wat het is en ik zeg eerlijk of ik de juiste ben."],
    ["Kun je ons team versterken als extra capaciteit?", "Ja. Ik werk in jullie repo, tools en reviewproces, en begin graag met een kleine betaalde testopdracht zodat je het werk eerst kunt beoordelen."],
    ["Hoe werken facturatie en tijdzones?", "Ik factureer in EUR via mijn eigen geregistreerde bedrijf in Letland. Ik zit in Riga (EET), een uur voor op Midden-Europa, dus werktijden overlappen bijna volledig met teams in Nederland, Duitsland en de Noordse landen."],
  ],
  notFound: { title: "Pagina niet gevonden", home: "Naar de homepage" },
  footer: {
    work: "Werk",
    caseStudies: "Cases",
    services: "Diensten",
    process: "Werkwijze",
    stack: "Stack",
    languages: "Talen",
    languageList: ["Engels", "Lets", "Russisch", "Duits B1"],
    social: "Social",
    email: "E-mail",
  },
};
