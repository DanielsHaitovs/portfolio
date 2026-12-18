import type { Copy } from "./types";

// Im FAQ angezeigt. Bei Änderungen im Zeitplan anpassen.
const availability = "Ich habe gerade Kapazität für neue Projekte.";

export const de: Copy = {
  role: "Senior Full-Stack-Entwickler",
  seo: {
    title: "Daniels Haitovs · Freelance Full-Stack-Entwickler für E-Commerce (EU)",
    description:
      "Senior Freelance Full-Stack-Entwickler in Riga für E-Commerce in der EU: Magento 2, Next.js, NestJS, Stripe, iDEAL und BLIK. Festpreis oder 80 €/Std.",
    keywords: [
      "Freelance Full-Stack-Entwickler", "Magento 2 Entwickler", "Next.js Entwickler", "NestJS Entwickler",
      "Stripe Integration", "iDEAL Integration", "BLIK Zahlungen", "Headless Commerce", "E-Commerce Entwickler EU",
      "Freelancer Entwickler Lettland", "Freelance Entwickler Riga", "BigCommerce Entwickler", "Checkout Fehler beheben",
    ],
  },
  nav: { home: "Startseite", work: "Projekte", services: "Leistungen", faq: "FAQ", hire: "Anfragen", linkedin: "LinkedIn-Profil", language: "Sprache" },
  hero: {
    eyebrow: "Freelance · Riga, Lettland · EU-weit",
    h1Extra: "Freelance-Entwickler für E-Commerce, Magento 2, Next.js und Zahlungen",
    left: "Senior Full-Stack",
    right: "Gebaut für Produktion",
    sub: "Checkouts, Zahlungen und Integrationen, die funktionieren, wenn echtes Geld durch sie fließt.",
    cta: "Kostenlos prüfen lassen",
    seeWork: "Projekte ansehen",
  },
  features: [
    { icon: "card", lines: ["Zahlungen &", "Checkout"] },
    { icon: "stack", lines: ["Headless", "Commerce"] },
    { icon: "node", lines: ["ERP &", "Marktplätze"] },
    { icon: "bolt", lines: ["High-Load", "Node.js"] },
  ],
  intro:
    "Sieben Jahre Shops, Zahlungsabläufe und Plattformen, in den Niederlanden, Lettland und Großbritannien. Headless Commerce, Stripe, ERP- und Marktplatz-Synchronisierung, NestJS-Services unter Last.",
  outro: "Wenn echtes Geld durchläuft, muss es funktionieren. Ich sorge dafür, dass es das tut.",
  bigWord: "Es muss laufen",
  bigWordScale: 0.94,
  stage: {
    label: "Illustration eines mobilen Checkouts",
    checkout: "Kasse",
    items: "2 Artikel",
    card: "Karte",
    synced: "Webhook empfangen · Bestellung synchronisiert",
    pay: "Zahlen",
    localMethods: "Lokale Methoden",
    stock: "Bestand · 3 Lager",
    underLoad: "p95 unter Last",
    order: "Bestellung",
  },
  work: {
    heading: "Ausgewählte Projekte",
    sub: "Systeme, die ich konzipiert, gebaut und am Laufen gehalten habe, mit echten Bestellungen und echtem Geld.",
    ownHeading: "Eigene Produkte",
    ownSub: "Produkte, die ich selbst konzipiere und baue, mit KI dort, wo sie hilft.",
  },
  cases: [
    {
      meta: "Fintech-Payment-Gateway · Riga · seit 2025",
      title: "Ein Payment-Gateway, stabil unter Last",
      body: "Ein Payment-Gateway mit 10 Transaktionen pro Sekunde, Tendenz steigend, von absturzanfällig zu stabil gebracht. Eine Tabelle mit 4 Millionen Zeilen indexiert und gecacht, langsame Aufgaben mit Pub/Sub und Dead-Letter-Queue auf BullMQ und Redis verlagert, eine Callback-Inbox gebaut sowie Last- und Penetrationstests, Logging und mehr als 10 Integrationen ergänzt.",
      result: "Zentrale Abfrage von 20 s auf 0,4 s; 10 Callbacks in unter 3 ms verarbeitet",
    },
    {
      meta: "Niederländischer Hersteller · 7 Länder · 2022–2025",
      title: "Von Magento zu Headless BigCommerce",
      body: "Mitgearbeitet an der Migration eines Herstellers, der in den Niederlanden, Deutschland, Frankreich, Spanien, Italien, Polen und Großbritannien sowie über Amazon in jedem dieser Länder verkauft, zu Headless BigCommerce. NestJS-Services und Integrationen für Bestellungen, Kunden, Rabatte, Marketing, Amazon-Kanäle, Stripe, DHL und B2B-Partner gebaut und gepflegt.",
      result: "Tausende Bestellungen am Tag aus 14 Storefronts in die Produktion, ohne manuelle Schritte",
    },
    {
      meta: "Modehändler · Riga · seit 2023",
      title: "Headless Magento mit ERP-Anbindung",
      body: "Verantwortlich für die Architektur eines Headless-Magento-2-Shops auf ScandiPWA. Ein ERP integriert und manuell gepflegte Bestände durch eine automatische Synchronisierung über Lager sowie Farfetch, Miinto, Koongo und Moneo ersetzt, dazu saisonale Produkte, Kampagnen, Attribute, SEO, Berichte und B2B-Feeds.",
      result: "Hunderttausende SKUs synchron, keine manuellen Bestandsänderungen",
    },
    {
      meta: "Magento-Agentur · Riga · 2021",
      title: "Drei Magento-2-Markenshops in einem Jahr",
      body: "Full-Stack-Arbeit an den Shops von B&B Italia, Scarpe&Scarpe und Aspesi: Frontend, Backend und Integrationen in Multi-Store-Setups mit mehreren Themes. Eigene Module gebaut, den Admin-Bereich erweitert und Drittanbieter-Plugins an jede Marke angepasst.",
      result: "Drei internationale Markenshops in einem Jahr live",
    },
    {
      meta: "Reisebuchungs-Startup · Riga · 2025",
      title: "Plattform für Reisebuchungen",
      body: "Eine Next.js-Plattform komplett gebaut, um Reisepakete zu suchen, zu filtern und zu buchen, angebunden an die Waavo-API für Reiseangebote und an Paysera-Zahlungen für Buchungen in Echtzeit.",
      result: "Von der Suche bis zur bezahlten Buchung in einem Ablauf, für SEO gebaut",
    },
    {
      meta: "Brunnenbohrfirma · Riga · 2026",
      title: "Website für Anfragen mit Online-Terminbuchung",
      body: "Die Next.js-Website des Unternehmens komplett recherchiert, gestaltet und gebaut, mit einer REST-API für Terminbuchungen, automatischen E-Mail-Bestätigungen sowie Tracking mit Google Analytics und Search Console.",
      result: "100/100 SEO-Score zum Start",
    },
  ],
  products: [
    {
      meta: "Eigenes Produkt · in Entwicklung · seit 2023",
      title: "Commerce- und ERP-Plattform",
      body: "Eine Plattform, mit der ein Unternehmen mit wenigen Klicks einen B2B- und B2C-Shop einrichten kann, mit integriertem ERP, Lager, Vertrieb und Buchhaltung. Allein konzipiert und gebaut: NestJS-Services für Gateway, Benutzer und Rollen, Audit und Katalog, ein Next.js-Workspace, Mandantenfähigkeit, MFA, mTLS zwischen den Services, idempotente Requests und zuverlässiges Messaging über RabbitMQ.",
      result: "Architektur, Backend, UI, Infrastruktur und Monitoring, alles allein gebaut",
    },
    {
      meta: "Eigenes Produkt · KI · 2026",
      title: "KI-Buchhaltungsassistent",
      body: "Ein Buchhaltungsdienst mit integrierter KI, der zu privaten und Unternehmenseinkünften sowie zu Finanzregeln nach lettischem Recht Vorschläge macht und berät. Importiert Kontoauszüge aus PDF-, Excel- und Word-Dateien, behält die Daten auf dem Rechner des Eigentümers und meldet sich per Authenticator-App an.",
      result: "Funktionierender Prototyp, 196 Commits in sechs Wochen",
    },
    {
      meta: "Eigenes Produkt · KI · 2026",
      title: "KI-Trading-Workstation",
      body: "Liest Finanznachrichten, sobald sie erscheinen, bewertet sie mit Claude (mit Stichwort-Fallback) und kombiniert sie mit technischen Indikatoren zu Kauf-, Verkaufs- oder Halteempfehlungen. Vergleicht Strategien für jedes Symbol und sendet Orders per REST an Interactive Brokers, abgesichert durch Risikolimits, Order-Vorschau, Not-Aus und Audit-Log. Jede Order wird von einem Menschen freigegeben.",
      result: "Simulator-, Paper- und Live-Modus; 246 Commits in zwei Wochen",
    },
  ],
  numbers: [
    ["7", "Jahre in E-Commerce und Fintech"],
    ["50x", "schnellere zentrale Abfrage auf einer Tabelle mit 4 Millionen Zeilen in einem Payment-Gateway"],
    ["14", "Storefronts in 7 Ländern, Bestellungen ohne manuelle Schritte in der Produktion"],
    ["3", "Magento-Markenshops in einem Jahr live: B&B Italia, Aspesi, Scarpe&Scarpe"],
  ],
  about: {
    heading: "Hallo, ich bin Daniels",
    photoAlt: "Porträt von Daniels Haitovs",
    paragraphs: [
      "Ich bin Senior Full-Stack-Entwickler in Riga. 2019 habe ich bei Scandiweb mit dem Testen großer Magento-Shops angefangen und danach bei 77Agency, Teil der Jakala-Gruppe, Magento-2-Shops für Marken wie B&B Italia und Aspesi gebaut.",
      "2022 bin ich innerhalb eines Monats in die Niederlande gezogen, um bei Goedgemerkt anzufangen. Dort habe ich an der Headless-Commerce-Plattform, an NestJS-Services und an Integrationen für einen Hersteller mitgearbeitet, der in der ganzen EU und in Großbritannien verkauft. Heute verantworte ich die Architektur des Headless-Magento-Shops von PlazaFashionStore und übernehme Kundenprojekte über meine eigene Firma.",
      "Ich liefere im KI-Tempo mit dem Urteilsvermögen eines Seniors: Claude und andere LLMs schreiben, prüfen und testen jeden Tag mit mir, und nichts geht ohne meine eigene Prüfung und Sicherheitschecks live. Wenn ein Kunde es braucht, baue ich auch LLM-Funktionen in Produkte ein.",
      "Ich weiß nicht alles. Wenn ich auf ein Problem stoße, das ich nicht verstehe, bleibe ich dran, bis ich es gelöst habe.",
    ],
  },
  servicesSection: {
    heading: "Leistungen",
    sub: "Festpreise für kleine Aufträge, ein Festpreisangebot für größere Projekte oder Senior-Unterstützung auf Stundenbasis.",
    start: "Starten",
  },
  services: [
    {
      title: "Lokale Zahlungsmethoden",
      body: "Ihr Shop liefert ins Ausland, nimmt aber nur Karten an. Ich ergänze, was Kunden in jedem Land erwarten.",
      points: ["iDEAL, Bancontact, BLIK, P24, Klarna", "Eingerichtet über Stripe", "Komplett getestet, inklusive Erstattungen"],
      hot: true,
    },
    {
      title: "Checkout- und Integrationsfehler",
      body: "Fehlgeschlagene Zahlungen, defekte Checkout-Schritte, verpasste Webhooks, ERP- oder Versand-Syncs, die auseinanderlaufen.",
      points: ["Analyse und Behebung", "Magento 2, BigCommerce, Headless", "Schriftliche Zusammenfassung der Ursache"],
    },
    {
      title: "Senior-Verstärkung",
      body: "Senior-Unterstützung für Agenturen und Produktteams, deren Backlog schneller wächst als das Team.",
      points: ["Magento 2, PHP, NestJS, Next.js", "In Ihrem Repo und Ihrem Prozess", "Zuerst eine kleine bezahlte Testaufgabe"],
    },
  ],
  price: { from: (eur) => `ab ${eur} €`, hourly: (eur) => `${eur} €/Std.` },
  contact: {
    stepsHeading: "So läuft ein Auftrag",
    sendHeading: "Schicken Sie mir das Problem",
    note: "Ich arbeite auf Englisch. Deutsch spreche ich auf B1-Niveau.",
    copyEmail: "E-Mail kopieren",
    copied: "Kopiert",
    book: "15-Minuten-Call buchen",
    faqHeading: "FAQ",
  },
  steps: [
    ["Kostenlose Prüfung", "Schicken Sie mir das Problem und einen Link. Ich sage Ihnen, woran es liegt."],
    ["Festpreis", "Preis und Liefertermin stehen fest, bevor die Arbeit beginnt."],
    ["Lieferung", "Meist innerhalb einer Woche, getestet auf Ihrem System."],
    ["Rechnung", "Eine Rechnung in EUR von meiner lettischen Firma, bezahlt, wenn es funktioniert."],
  ],
  faq: [
    ["Können Sie diese Woche anfangen?", `Ja. ${availability} Schicken Sie mir das Problem und einen Link, und ich antworte innerhalb eines Tages mit einem Festpreis oder einer Zeitschätzung.`],
    ["Was umfasst die kostenlose Prüfung?", "Ich schaue mir den Shop oder die Codebasis auf das beschriebene Problem an und sage Ihnen, woran es liegt und was die Behebung umfasst. Sie entscheiden, ob es weitergeht; die Prüfung kostet nichts."],
    ["Mit welchen Plattformen arbeiten Sie?", "Mein Produktionshintergrund sind Magento 2, BigCommerce und Headless-Shops auf Next.js, mit NestJS-Services, Stripe sowie Versand- und ERP-Integrationen. Wenn Ihre Plattform eine andere ist, sagen Sie mir welche, und ich sage Ihnen ehrlich, ob ich der Richtige dafür bin."],
    ["Können Sie unser Team als Verstärkung ergänzen?", "Ja. Ich arbeite in Ihrem Repo, mit Ihren Tools und in Ihrem Review-Prozess und starte gern mit einer kleinen bezahlten Testaufgabe, damit Sie die Arbeit zuerst beurteilen können."],
    ["Wie funktionieren Rechnung und Zeitzonen?", "Ich stelle Rechnungen in EUR über meine eigene eingetragene Firma in Lettland. Ich bin in Riga (EET), eine Stunde vor Mitteleuropa, sodass sich die Arbeitszeiten mit Teams in den Niederlanden, Deutschland und den nordischen Ländern fast vollständig überschneiden."],
  ],
  notFound: { title: "Seite nicht gefunden", home: "Zur Startseite" },
  footer: {
    work: "Arbeit",
    caseStudies: "Projekte",
    services: "Leistungen",
    process: "Ablauf",
    stack: "Stack",
    languages: "Sprachen",
    languageList: ["Englisch", "Lettisch", "Russisch", "Deutsch B1"],
    social: "Social",
    email: "E-Mail",
  },
};
