// All copy for the site lives here. Edit this file to change text, prices or case studies.

export const site = {
  name: "Daniels Haitovs",
  handle: "daniels.haitovs",
  role: "Senior full-stack engineer",
  location: "Riga, Latvia",
  email: "dnaforsolutions@gmail.com",
  linkedin: "https://www.linkedin.com/in/daniels-haitovs-b3607616b/",
  rate: "€80/h",
  // Optional link to a booking page (e.g. Cal.com). When set, the contact section shows a "Book a call" button.
  booking: "",
  // Set NEXT_PUBLIC_SITE_URL to the live domain (used for canonical URLs, sitemap, social cards).
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://danielshaitovs.dev").replace(/\/$/, ""),
  city: "Riga",
  country: "LV",
  photo: "/profile_image.jpg", // file in /public; shown in the About section and in Google results
};

// Search and social copy. Title ~60 chars, description ~155 chars.
export const seo = {
  title: "Daniels Haitovs · Freelance Full-Stack Developer for E-commerce (EU)",
  description:
    "Senior freelance full-stack developer in Riga for EU e-commerce: Magento 2, Next.js, NestJS, Stripe, iDEAL and BLIK payments. Fixed quotes or €80/h.",
  keywords: [
    "freelance full-stack developer", "Magento 2 developer", "Next.js developer", "NestJS developer",
    "Stripe integration", "iDEAL integration", "BLIK payments", "headless commerce", "e-commerce developer EU",
    "freelance developer Latvia", "freelance developer Riga", "BigCommerce developer", "checkout fix",
  ],
};

// Countries the services are offered to (ISO names for structured data).
export const areaServed = [
  "European Union", "Netherlands", "Germany", "Belgium", "Poland", "Latvia", "Lithuania", "Estonia",
  "Austria", "France", "Denmark", "Sweden", "Finland", "Ireland", "United Kingdom",
];

export const knowsAbout = [
  "Magento 2", "Adobe Commerce", "BigCommerce", "Next.js", "React", "NestJS", "Node.js", "TypeScript",
  "PostgreSQL", "Redis", "PHP", "Laravel", "BullMQ", "RabbitMQ", "Stripe", "iDEAL", "BLIK", "Bancontact", "Przelewy24", "Klarna",
  "MongoDB", "MySQL", "GraphQL", "Prisma", "Elasticsearch", "Varnish", "Python", "Docker", "Kubernetes", "GCP",
  "Grafana", "Playwright", "k6", "Paysera", "ScandiPWA", "Strapi",
  "LLM integration", "Claude API", "Model Context Protocol (MCP)", "AI agents", "Spec-driven development",
  "RabbitMQ", "Kubernetes", "OpenTelemetry", "Multi-tenancy",
  "Headless commerce", "ERP integration", "Payment integration", "Checkout optimisation",
];

export const hero = {
  eyebrow: "Freelance · Riga, Latvia · EU-wide",
  h1Extra: "freelance developer for e-commerce, Magento 2, Next.js and payments",
  left: "Senior full-stack",
  right: "Built for production",
  sub: "Checkouts, payments and integrations that keep working when real money goes through them.",
};

export type FeatureIcon = "card" | "stack" | "node" | "bolt";
export const features: { icon: FeatureIcon; lines: [string, string] }[] = [
  { icon: "card", lines: ["Payments &", "checkout"] },
  { icon: "stack", lines: ["Headless", "commerce"] },
  { icon: "node", lines: ["ERP &", "marketplaces"] },
  { icon: "bolt", lines: ["High-load", "Node.js"] },
];

export const intro =
  "Seven years of stores, payment flows and platforms, in the Netherlands, Latvia and the UK. Headless commerce, Stripe, ERP and marketplace syncs, NestJS services under load.";
export const outro =
  "When real money runs through it, it has to work. I make sure it does.";
export const bigWord = "It has to work";

export const about = {
  heading: "Hi, I'm Daniels",
  paragraphs: [
    "I'm a senior full-stack engineer in Riga. I started in 2019 testing large Magento stores at Scandiweb, then built Magento 2 stores for brands like B&B Italia and Aspesi at 77Agency, part of the Jakala group.",
    "In 2022 I moved to the Netherlands within a month to join Goedgemerkt, where I worked on the headless commerce platform, NestJS services and integrations for a manufacturer selling across the EU and UK. Today I lead the architecture of PlazaFashionStore's headless Magento store and take on client work through my own company.",
    "I've found a good use for AI: it's my everyday assistant, not a replacement for engineering. I use Claude and other LLMs to review code, write tests and check security, so what I ship stays high quality and secure. I also build LLM features into products when a client needs them.",
    "I don't know everything. When I hit a problem I don't understand, I keep going until I've figured it out.",
  ],
};

export const cases = [
  {
    meta: "Fintech payment gateway · Riga · 2025–now",
    title: "A payment gateway, stable under load",
    body: "Took a payment gateway handling 10 transactions a second, and growing, from crash-prone to stable. Indexed and cached a 4-million-row table, moved slow work onto BullMQ and Redis with pub/sub and a dead-letter queue, built a callback inbox, and added stress and penetration tests, logging and more than 10 integrations.",
    result: "Key query from 20 s to 0.4 s; 10 callbacks handled in under 3 ms",
    tags: ["Node.js", "TypeScript", "NestJS", "Next.js", "PostgreSQL", "MongoDB", "Prisma", "Redis", "BullMQ", "Pub/Sub", "Dead-letter queue", "Microservices", "Python", "TanStack Query", "nuqs", "SSR", "Docker", "Kubernetes", "Argo", "GCP", "Cloudflare", "Grafana", "Prometheus", "Loki", "k6", "Playwright", "Cucumber", "Jest", "Penetration testing", "CI/CD", "Git/GitLab", "Figma", "InDesign", "BrowserStack", "Unit tests", "Integration tests", "E2E tests", "Stress testing"],
  },
  {
    meta: "Dutch manufacturer · 7 countries · 2022–2025",
    title: "Magento to headless BigCommerce",
    body: "Worked on moving a manufacturer selling in the Netherlands, Germany, France, Spain, Italy, Poland and the UK, plus Amazon in each country, to headless BigCommerce. Built and maintained NestJS services and integrations for orders, customers, discounts, marketing, Amazon channels, Stripe, DHL and B2B partners.",
    result: "Thousands of orders a day from 14 storefronts to production, with no manual steps",
    tags: ["NestJS", "Next.js", "TypeScript", "BigCommerce", "Magento 2", "Adobe", "Strapi", "Stripe", "DHL API", "Amazon", "Facebook (Meta)", "Elasticsearch", "REST APIs", "Microservices", "Python", "PHP", "Docker", "Rancher", "CI/CD", "Git/GitLab", "Figma", "InDesign", "BrowserStack", "Unit tests", "Integration tests", "E2E tests", "Stress testing", "Penetration testing"],
  },
  {
    meta: "Fashion retailer · Riga · 2023–now",
    title: "Headless Magento wired to an ERP",
    body: "Lead the architecture of a headless Magento 2 store on ScandiPWA. Integrated an ERP and replaced hand-updated stock with one automated sync across warehouses and Farfetch, Miinto, Koongo and Moneo, along with seasonal products, campaigns, attributes, SEO, reports and B2B feeds.",
    result: "Hundreds of thousands of SKUs in sync, no manual stock updates",
    tags: ["Magento 2", "PHP", "ScandiPWA", "React", "GraphQL", "MySQL", "Elasticsearch", "Varnish", "Kibana", "ReadyMage", "ERP", "Farfetch", "Miinto", "Koongo", "Moneo", "B2B", "SEO", "Google Search Console", "Docker", "CI/CD", "Git/GitLab", "Google APIs", "Figma", "InDesign", "BrowserStack", "Unit tests", "Integration tests", "E2E tests", "Stress testing", "Penetration testing"],
  },
  {
    meta: "Magento agency · Riga · 2021",
    title: "Three Magento 2 brand stores in a year",
    body: "Full-stack work on the B&B Italia, Scarpe&Scarpe and Aspesi stores: front end, back end and integrations on multi-store setups with several themes. Built custom modules, extended the admin and adapted third-party plugins to each brand.",
    result: "Three international brand stores launched in one year",
    tags: ["Magento 2.3/2.4", "PHP", "MySQL", "Elasticsearch", "JavaScript", "jQuery", "Knockout.js", "LESS/CSS", "Multi-store", "Multi-theme", "Custom modules", "Admin customisation", "Amasty", "Mageplaza", "Third-party extensions", "Klarna", "Google Search Console", "Docker", "CI/CD", "Git/GitLab", "Figma", "InDesign", "BrowserStack", "Unit tests", "Integration tests", "E2E tests", "Stress testing", "Penetration testing"],
  },
  {
    meta: "Travel booking startup · Riga · 2025",
    title: "Travel booking platform",
    body: "Built a Next.js platform end to end for searching, filtering and booking travel packages, connected to the Waavo travel inventory API and Paysera payments for real-time bookings.",
    result: "Search to paid booking in one flow, built for SEO",
    tags: ["Next.js", "React", "TypeScript", "Waavo API", "Paysera", "REST APIs", "SSR", "Core Web Vitals", "SEO", "TanStack Query", "nuqs", "Docker", "CI/CD", "Git/GitLab", "Figma", "InDesign", "BrowserStack", "Unit tests", "Integration tests", "E2E tests", "Stress testing", "Penetration testing"],
  },
  {
    meta: "Water-well drilling company · Riga · 2026",
    title: "Lead site with online booking",
    body: "Researched, designed and built the company's Next.js site end to end, with a REST API for booking appointments, automated email confirmations, and Google Analytics and Search Console tracking.",
    result: "100/100 SEO score at launch",
    tags: ["Next.js", "React", "TypeScript", "REST API", "SMTP", "SSR", "Core Web Vitals", "SEO", "Google Analytics", "Google Search Console", "UI/UX design", "Docker", "CI/CD", "Git/GitLab", "Google APIs", "Figma", "InDesign", "BrowserStack", "Unit tests", "Integration tests", "E2E tests", "Stress testing", "Penetration testing"],
  },
];

// Products built on my own time. Shown under "Own products", same layout as the case studies.
export const products = [
  {
    meta: "Own product · in development · 2023–now",
    title: "Commerce and ERP platform",
    body: "A platform designed so a business can set up a B2B and B2C store in a few clicks, with ERP, warehouse, sales and accounting built in. Designed and built alone: NestJS services for the gateway, users and roles, audit and catalog, a Next.js workspace, multi-tenancy, MFA, mTLS between services, idempotent requests and durable messaging over RabbitMQ.",
    result: "Architecture, back end, UI, infrastructure and monitoring, all built solo",
    tags: ["Nx", "pnpm", "NestJS", "Fastify", "Next.js", "React", "TypeScript", "PostgreSQL", "MongoDB", "Redis", "RabbitMQ", "BullMQ", "TypeORM", "Microservices", "DDD", "Multi-tenancy", "MFA", "mTLS", "Swagger", "OpenTelemetry", "Prometheus", "Grafana", "Loki", "Tempo", "Traefik", "Nginx", "Docker", "Kubernetes", "Jest", "Playwright", "Mailpit", "CI/CD", "Git", "Spec Kit", "Claude Code", "MCP", "Unit tests", "Integration tests", "E2E tests", "Stress testing", "Penetration testing"],
  },
  {
    meta: "Own product · AI · 2026",
    title: "AI accounting assistant",
    body: "An accounting service with built-in AI that suggests and advises on personal and company income and on financial rules under Latvian law. Imports bank statements from PDF, Excel and Word files, keeps the data on the owner's machine, and signs in with an authenticator app.",
    result: "Working prototype, 196 commits in six weeks",
    tags: ["Next.js", "React", "NestJS", "TypeScript", "PostgreSQL", "LLM", "Zod", "Tailwind", "shadcn/ui", "PDF and Excel parsing", "TOTP", "Vitest", "Playwright", "Docker", "Spec Kit", "Claude Code", "Agent skills", "Unit tests", "Integration tests", "E2E tests", "Stress testing", "Penetration testing"],
  },
  {
    meta: "Own product · AI · 2026",
    title: "AI trading workstation",
    body: "Reads financial news as it is published, scores it with Claude (with a keyword fallback), and combines it with technical indicators into buy, sell or hold suggestions. Compares strategies on any symbol and sends orders to Interactive Brokers over REST, behind risk limits, order previews, a kill switch and an audit log. A person approves every order.",
    result: "Simulator, paper and live modes; 246 commits in two weeks",
    tags: ["NestJS", "Next.js", "React", "TypeScript", "PostgreSQL", "TypeORM", "Claude API", "Anthropic SDK", "WebSockets", "RSS", "Recharts", "SWR", "Zod", "Interactive Brokers API", "Vitest", "Playwright", "Docker", "Agent skills", "Claude Code", "Unit tests", "Integration tests", "E2E tests", "Stress testing", "Penetration testing"],
  },
];

export const numbers: [string, string][] = [
  ["7", "years in e-commerce and fintech"],
  ["50x", "faster key query on a 4-million-row table in a payment gateway"],
  ["14", "storefronts in 7 countries, orders flowing to production with no manual steps"],
  ["3", "Magento brand stores launched in one year: B&B Italia, Aspesi, Scarpe&Scarpe"],
];

export const services = [
  {
    title: "Local payment methods",
    body: "Your store ships abroad but only takes cards. I add what shoppers in each country expect.",
    points: ["iDEAL, Bancontact, BLIK, P24, Klarna", "Set up through Stripe", "Tested end to end, refunds included"],
    price: "from €400",
    hot: true,
  },
  {
    title: "Checkout & integration fixes",
    body: "Failed payments, broken checkout steps, missed webhooks, ERP or shipping syncs that drift.",
    points: ["Diagnosis and fix", "Magento 2, BigCommerce, headless", "Written summary of the cause"],
    price: "from €250",
  },
  {
    title: "Senior overflow dev",
    body: "Senior hands for agencies and product teams whose backlog is growing faster than the team.",
    points: ["Magento 2, PHP, NestJS, Next.js", "Inside your repo and process", "Small paid test task first"],
    price: "€80/h",
  },
];

export const steps: [string, string][] = [
  ["Free look", "Send the problem and a link. I tell you what is wrong."],
  ["Fixed quote", "Price and delivery date before anything starts."],
  ["Delivery", "Usually within a week, tested on your system."],
  ["Invoice", "An invoice in EUR from my Latvian company, paid once it works."],
];

// Shown in the FAQ. Update when your schedule changes, e.g. "My next free slot starts in March."
export const availability = "I have room for new projects right now.";

export const faq: [string, string][] = [
  ["Can you start this week?", `Yes. ${availability} Send the problem and a link, and I'll reply within a day with a fixed price or a time estimate.`],
  ["What does the free look include?", "I check the store or codebase for the issue you describe and tell you what is wrong and what fixing it involves. You decide whether to go ahead; there's no charge for the look."],
  ["Which platforms do you work with?", "My production background is Magento 2, BigCommerce and headless stores on Next.js, with NestJS services, Stripe and shipping and ERP integrations. If yours is something else, tell me what it is and I'll say honestly whether I'm the right fit."],
  ["Can you join our team as overflow?", "Yes. I work inside your repo, tools and review process, and I'm happy to start with a small paid test task so you can judge the work first."],
  ["How do invoicing and time zones work?", "I invoice in EUR through my own registered company in Latvia. I'm in Riga (EET), one hour ahead of Central Europe, so working hours overlap almost completely with teams in the Netherlands, Germany and the Nordics."],
];

export const footer = {
  stack: ["TypeScript", "NestJS · Next.js", "Stripe", "Magento 2", "BigCommerce"],
  languages: ["English", "Latvian", "Russian", "German B1"],
};
