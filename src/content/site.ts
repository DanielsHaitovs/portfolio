// All copy for the site lives here. Edit this file to change text, prices or case studies.

export const site = {
  name: "Daniels Haitovs",
  handle: "daniels.haitovs",
  role: "Senior full-stack engineer",
  location: "Riga, Latvia",
  email: "dnaforsolutions@gmail.com",
  linkedin: "https://www.linkedin.com/in/daniels-haitovs-b3607616b/",
  rate: "€45/h",
  // Set NEXT_PUBLIC_SITE_URL to the live domain (used for canonical URLs, sitemap, social cards).
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://danielshaitovs.dev").replace(/\/$/, ""),
  city: "Riga",
  country: "LV",
  photo: "", // add a public URL to a headshot here to show it in Google results
};

// Search and social copy. Title ~60 chars, description ~155 chars.
export const seo = {
  title: "Daniels Haitovs · Freelance Full-Stack Developer for E-commerce (EU)",
  description:
    "Senior freelance full-stack developer in Riga for EU e-commerce: Magento 2, Next.js, NestJS, Stripe, iDEAL and BLIK payments. Fixed-price fixes or €45/h.",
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
  "PostgreSQL", "Redis", "WordPress", "Laravel", "Stripe", "iDEAL", "BLIK", "Bancontact", "Przelewy24", "Klarna",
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
  "Seven years of stores, payment flows and platforms, in the Netherlands and Latvia. Headless commerce, Stripe, ERP and marketplace syncs, NestJS services under load.";
export const outro =
  "The engineer you bring in when the checkout can't break. Fixed prices for small jobs, senior hands for backlogs.";
export const bigWord = "It has to work";

export const cases = [
  {
    meta: "Goedgemerkt B.V. · Netherlands · 2022–2025",
    title: "Magento to headless BigCommerce",
    body: "Moved a manufacturing business to headless BigCommerce and built most of its infrastructure as NestJS microservices: Stripe payments, DHL shipping APIs, Strapi content and B2B partner integrations.",
    result: "Stable automation across production sites in the EU and UK",
    tags: ["NestJS", "Next.js", "Stripe", "BigCommerce", "DHL API"],
  },
  {
    meta: "Spinwise · Riga · 2025–now",
    title: "High-load Node.js, made faster",
    body: "Optimised Node.js services and database architecture, built an inbox pattern for reliable callback processing, and ran stress tests to find bottlenecks under heavy concurrent load.",
    result: "Reliable callback handling, checked with stress tests",
    tags: ["Node.js", "TypeScript", "k6", "Queues"],
  },
  {
    meta: "PlazaFashionStore · Riga · 2023–now",
    title: "Headless Magento wired to an ERP",
    body: "Lead the architecture of a headless Magento 2 store on ScandiPWA, integrated an ERP, and centralised stock across warehouses and external sources like Farfetch, Koongo and Moneo.",
    result: "One inventory across warehouses and marketplaces",
    tags: ["Magento 2", "React", "ERP", "B2B"],
  },
  {
    meta: "Sofiture · Riga · 2025",
    title: "Travel booking platform",
    body: "Built a Next.js platform end to end for searching, filtering and booking travel packages, integrated with flight and hotel inventory providers and payment gateways for real-time transactions.",
    result: "Live bookings and payments with top-tier SEO",
    tags: ["Next.js", "React", "Payments", "SEO"],
  },
];

export const numbers: [string, string][] = [
  ["7", "years in e-commerce and fintech"],
  ["100", "/100 SEO score on a Next.js platform launched in 2026"],
  ["3", "brand stores shipped in one year in a 5-dev team, incl. B&B Italia and Aspesi"],
  ["EU+UK", "production sites kept running on my integrations"],
];

export const services = [
  {
    title: "Local payment methods",
    body: "Your store ships abroad but only takes cards. I add what shoppers in each country expect.",
    points: ["iDEAL, Bancontact, BLIK, P24, Klarna", "Set up through Stripe", "Tested end to end, refunds included"],
    price: "from €250",
    hot: true,
  },
  {
    title: "Checkout & integration fixes",
    body: "Failed payments, broken checkout steps, missed webhooks, ERP or shipping syncs that drift.",
    points: ["Diagnosis and fix", "Magento 2, BigCommerce, headless", "Written summary of the cause"],
    price: "from €150",
  },
  {
    title: "Senior overflow dev",
    body: "Extra hands for agencies and product teams with a backlog before the New Year.",
    points: ["NestJS, Next.js, React", "Inside your repo and process", "Small paid test task first"],
    price: "€45/h",
  },
];

export const steps: [string, string][] = [
  ["Free look", "Send the problem and a link. I tell you what is wrong."],
  ["Fixed quote", "Price and delivery date before anything starts."],
  ["Delivery", "Usually 2–3 working days, tested on your system."],
  ["Invoice", "You pay in EUR once it works."],
];

export const faq: [string, string][] = [
  ["Can you start this week?", "Yes. I have capacity through December and January. Send the problem and a link, and I'll reply within a day with a fixed price or a time estimate."],
  ["What does the free look include?", "I check the store or codebase for the issue you describe and tell you what is wrong and what fixing it involves. You decide whether to go ahead; there's no charge for the look."],
  ["Which platforms do you work with?", "My production background is Magento 2, BigCommerce and headless stores on Next.js, with NestJS services, Stripe and shipping and ERP integrations. If yours is something else, tell me what it is and I'll say honestly whether I'm the right fit."],
  ["Can you join our team as overflow?", "Yes. I work inside your repo, tools and review process, and I'm happy to start with a small paid test task so you can judge the work first."],
  ["How do invoicing and time zones work?", "I invoice in EUR. I'm in Riga (EET), one hour ahead of Central Europe, so working hours overlap almost completely with teams in the Netherlands, Germany and the Nordics."],
];

export const footer = {
  stack: ["TypeScript", "NestJS · Next.js", "Stripe", "Magento 2", "BigCommerce"],
  languages: ["English", "Latvian", "Russian", "German B1"],
};
