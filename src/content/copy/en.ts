import type { Copy } from "./types";

// Shown in the FAQ. Update when your schedule changes, e.g. "My next free slot starts in March."
const availability = "I have room for new projects right now.";

export const en: Copy = {
  role: "Senior full-stack engineer",
  seo: {
    title: "Daniels Haitovs · Freelance Full-Stack Developer for E-commerce (EU)",
    description:
      "Senior freelance full-stack developer in Riga for EU e-commerce: Magento 2, Next.js, NestJS, Stripe, iDEAL and BLIK payments. Fixed quotes or €80/h.",
    keywords: [
      "freelance full-stack developer", "Magento 2 developer", "Next.js developer", "NestJS developer",
      "Stripe integration", "iDEAL integration", "BLIK payments", "headless commerce", "e-commerce developer EU",
      "freelance developer Latvia", "freelance developer Riga", "BigCommerce developer", "checkout fix",
    ],
  },
  nav: { home: "home", work: "Work", services: "Services", faq: "FAQ", hire: "Hire me", linkedin: "LinkedIn profile", language: "Language" },
  hero: {
    eyebrow: "Freelance · Riga, Latvia · EU-wide",
    h1Extra: "freelance developer for e-commerce, Magento 2, Next.js and payments",
    left: "Senior full-stack",
    right: "Built for production",
    sub: "Checkouts, payments and integrations that keep working when real money goes through them.",
    cta: "Get a free look",
    seeWork: "See the work",
  },
  features: [
    { icon: "card", lines: ["Payments &", "checkout"] },
    { icon: "stack", lines: ["Headless", "commerce"] },
    { icon: "node", lines: ["ERP &", "marketplaces"] },
    { icon: "bolt", lines: ["High-load", "Node.js"] },
  ],
  intro:
    "Seven years of stores, payment flows and platforms, in the Netherlands, Latvia and the UK. Headless commerce, Stripe, ERP and marketplace syncs, NestJS services under load.",
  outro: "When real money runs through it, it has to work. I make sure it does.",
  bigWord: "It has to work",
  stage: {
    label: "Illustration of a mobile checkout",
    checkout: "Checkout",
    items: "2 items",
    card: "Card",
    synced: "Webhook received · order synced",
    pay: "Pay",
    localMethods: "Local methods",
    stock: "Stock · 3 warehouses",
    underLoad: "p95 under load",
    order: "Order",
  },
  work: {
    heading: "Selected work",
    sub: "Systems I designed, built and kept running, with real orders and real money going through them.",
    ownHeading: "Own products",
    ownSub: "Products I design and build on my own, with AI built in where it helps.",
  },
  cases: [
    {
      meta: "Fintech payment gateway · Riga · 2025–now",
      title: "A payment gateway, stable under load",
      body: "Took a payment gateway handling 10 transactions a second, and growing, from crash-prone to stable. Indexed and cached a 4-million-row table, moved slow work onto BullMQ and Redis with pub/sub and a dead-letter queue, built a callback inbox, and added stress and penetration tests, logging and more than 10 integrations.",
      result: "Key query from 20 s to 0.4 s; 10 callbacks handled in under 3 ms",
    },
    {
      meta: "Dutch manufacturer · 7 countries · 2022–2025",
      title: "Magento to headless BigCommerce",
      body: "Worked on moving a manufacturer selling in the Netherlands, Germany, France, Spain, Italy, Poland and the UK, plus Amazon in each country, to headless BigCommerce. Built and maintained NestJS services and integrations for orders, customers, discounts, marketing, Amazon channels, Stripe, DHL and B2B partners.",
      result: "Thousands of orders a day from 14 storefronts to production, with no manual steps",
    },
    {
      meta: "Fashion retailer · Riga · 2023–now",
      title: "Headless Magento wired to an ERP",
      body: "Lead the architecture of a headless Magento 2 store on ScandiPWA. Integrated an ERP and replaced hand-updated stock with one automated sync across warehouses and Farfetch, Miinto, Koongo and Moneo, along with seasonal products, campaigns, attributes, SEO, reports and B2B feeds.",
      result: "Hundreds of thousands of SKUs in sync, no manual stock updates",
    },
    {
      meta: "Magento agency · Riga · 2021",
      title: "Three Magento 2 brand stores in a year",
      body: "Full-stack work on the B&B Italia, Scarpe&Scarpe and Aspesi stores: front end, back end and integrations on multi-store setups with several themes. Built custom modules, extended the admin and adapted third-party plugins to each brand.",
      result: "Three international brand stores launched in one year",
    },
    {
      meta: "Travel booking startup · Riga · 2025",
      title: "Travel booking platform",
      body: "Built a Next.js platform end to end for searching, filtering and booking travel packages, connected to the Waavo travel inventory API and Paysera payments for real-time bookings.",
      result: "Search to paid booking in one flow, built for SEO",
    },
    {
      meta: "Water-well drilling company · Riga · 2026",
      title: "Lead site with online booking",
      body: "Researched, designed and built the company's Next.js site end to end, with a REST API for booking appointments, automated email confirmations, and Google Analytics and Search Console tracking.",
      result: "100/100 SEO score at launch",
    },
  ],
  products: [
    {
      meta: "Own product · in development · 2023–now",
      title: "Commerce and ERP platform",
      body: "A platform designed so a business can set up a B2B and B2C store in a few clicks, with ERP, warehouse, sales and accounting built in. Designed and built alone: NestJS services for the gateway, users and roles, audit and catalog, a Next.js workspace, multi-tenancy, MFA, mTLS between services, idempotent requests and durable messaging over RabbitMQ.",
      result: "Architecture, back end, UI, infrastructure and monitoring, all built solo",
    },
    {
      meta: "Own product · AI · 2026",
      title: "AI accounting assistant",
      body: "An accounting service with built-in AI that suggests and advises on personal and company income and on financial rules under Latvian law. Imports bank statements from PDF, Excel and Word files, keeps the data on the owner's machine, and signs in with an authenticator app.",
      result: "Working prototype, 196 commits in six weeks",
    },
    {
      meta: "Own product · AI · 2026",
      title: "AI trading workstation",
      body: "Reads financial news as it is published, scores it with Claude (with a keyword fallback), and combines it with technical indicators into buy, sell or hold suggestions. Compares strategies on any symbol and sends orders to Interactive Brokers over REST, behind risk limits, order previews, a kill switch and an audit log. A person approves every order.",
      result: "Simulator, paper and live modes; 246 commits in two weeks",
    },
  ],
  numbers: [
    ["7", "years in e-commerce and fintech"],
    ["50x", "faster key query on a 4-million-row table in a payment gateway"],
    ["14", "storefronts in 7 countries, orders flowing to production with no manual steps"],
    ["3", "Magento brand stores launched in one year: B&B Italia, Aspesi, Scarpe&Scarpe"],
  ],
  about: {
    heading: "Hi, I'm Daniels",
    photoAlt: "Portrait of Daniels Haitovs",
    paragraphs: [
      "I'm a senior full-stack engineer in Riga. I started in 2019 testing large Magento stores at Scandiweb, then built Magento 2 stores for brands like B&B Italia and Aspesi at 77Agency, part of the Jakala group.",
      "In 2022 I moved to the Netherlands within a month to join Goedgemerkt, where I worked on the headless commerce platform, NestJS services and integrations for a manufacturer selling across the EU and UK. Today I lead the architecture of PlazaFashionStore's headless Magento store and take on client work through my own company.",
      "I ship at AI speed with senior judgment: Claude and other LLMs write, review and test with me every day, and nothing ships without my own review and security checks. I also build LLM features into products when a client needs them.",
      "I don't know everything. When I hit a problem I don't understand, I keep going until I've figured it out.",
    ],
  },
  servicesSection: {
    heading: "Services",
    sub: "Fixed prices for small jobs, a fixed quote for bigger projects, or senior hands by the hour.",
    start: "Start",
  },
  services: [
    {
      title: "Local payment methods",
      body: "Your store ships abroad but only takes cards. I add what shoppers in each country expect.",
      points: ["iDEAL, Bancontact, BLIK, P24, Klarna", "Set up through Stripe", "Tested end to end, refunds included"],
      hot: true,
    },
    {
      title: "Checkout & integration fixes",
      body: "Failed payments, broken checkout steps, missed webhooks, ERP or shipping syncs that drift.",
      points: ["Diagnosis and fix", "Magento 2, BigCommerce, headless", "Written summary of the cause"],
    },
    {
      title: "Senior overflow dev",
      body: "Senior hands for agencies and product teams whose backlog is growing faster than the team.",
      points: ["Magento 2, PHP, NestJS, Next.js", "Inside your repo and process", "Small paid test task first"],
    },
  ],
  price: { from: (eur) => `from €${eur}`, hourly: (eur) => `€${eur}/h` },
  contact: {
    stepsHeading: "How a job runs",
    sendHeading: "Send me the problem",
    copyEmail: "Copy email",
    copied: "Copied",
    book: "Book a 15-minute call",
    faqHeading: "FAQ",
  },
  steps: [
    ["Free look", "Send the problem and a link. I tell you what is wrong."],
    ["Fixed quote", "Price and delivery date before anything starts."],
    ["Delivery", "Usually within a week, tested on your system."],
    ["Invoice", "An invoice in EUR from my Latvian company, paid once it works."],
  ],
  faq: [
    ["Can you start this week?", `Yes. ${availability} Send the problem and a link, and I'll reply within a day with a fixed price or a time estimate.`],
    ["What does the free look include?", "I check the store or codebase for the issue you describe and tell you what is wrong and what fixing it involves. You decide whether to go ahead; there's no charge for the look."],
    ["Which platforms do you work with?", "My production background is Magento 2, BigCommerce and headless stores on Next.js, with NestJS services, Stripe and shipping and ERP integrations. If yours is something else, tell me what it is and I'll say honestly whether I'm the right fit."],
    ["Can you join our team as overflow?", "Yes. I work inside your repo, tools and review process, and I'm happy to start with a small paid test task so you can judge the work first."],
    ["How do invoicing and time zones work?", "I invoice in EUR through my own registered company in Latvia. I'm in Riga (EET), one hour ahead of Central Europe, so working hours overlap almost completely with teams in the Netherlands, Germany and the Nordics."],
  ],
  notFound: { title: "Page not found", home: "Go to the home page" },
  footer: {
    work: "Work",
    caseStudies: "Case studies",
    services: "Services",
    process: "Process",
    stack: "Stack",
    languages: "Languages",
    languageList: ["English", "Latvian", "Russian", "German B1"],
    social: "Social",
    email: "Email",
  },
};
