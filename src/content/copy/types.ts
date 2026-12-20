// Shape of the translated copy. Every language file in this folder must fill all of it.

export type FeatureIcon = "card" | "stack" | "node" | "bolt";

export type CaseText = {
  meta: string;
  title: string;
  body: string;
  result: string;
};

export type Copy = {
  name: string; // how the name is written in this language
  role: string;
  seo: { title: string; description: string; keywords: string[] };
  // Social share image (opengraph-image): alt text, place line and the two headline lines
  og: { alt: string; place: string; lines: [string, string] };
  nav: { home: string; work: string; services: string; faq: string; blog: string; hire: string; linkedin: string; language: string };
  hero: {
    eyebrow: string;
    h1Extra: string; // read by screen readers and search engines only
    left: string;
    right: string;
    sub: string;
    cta: string;
    seeWork: string;
  };
  features: { icon: FeatureIcon; lines: [string, string] }[];
  intro: string;
  outro: string;
  bigWord: string;
  bigWordScale?: number; // shrinks the big headline when the translation is wider than the English one
  bigWordScaleMobile?: number; // same, for phones, where the headline wraps to two lines (defaults to bigWordScale)
  // Labels on the store checkout illustration (phone in the hero stage)
  stage: {
    label: string;
    checkout: string;
    items: string;
    card: string;
    total: string;
    item1: string;
    item2: string;
    synced: string;
    pay: string;
    methods: string;
    stock: string;
    underLoad: string;
    order: string;
  };
  work: { heading: string; sub: string; ownHeading: string; ownSub: string };
  cases: CaseText[]; // same order as caseTags in site.ts
  products: CaseText[]; // same order as productTags in site.ts
  numbers: [string, string][];
  about: { heading: string; photoAlt: string; paragraphs: string[] };
  servicesSection: { heading: string; sub: string; start: string };
  services: { title: string; body: string; points: string[]; hot?: boolean }[]; // same order as servicePrices
  price: { from: (eur: number) => string; hourly: (eur: number) => string };
  contact: {
    stepsHeading: string;
    sendHeading: string;
    note?: string; // shown under the email, e.g. which language calls are in
    copyEmail: string;
    copied: string;
    book: string;
    faqHeading: string;
  };
  steps: [string, string][];
  faq: [string, string][];
  blog: {
    title: string; // <title> of the blog index
    heading: string;
    sub: string;
    minutes: (n: number) => string; // reading time
    published: string;
    updated: string;
    allPosts: string;
    inEnglish: string; // label on posts not translated into this language
    empty: string;
    soon: string; // shown on a post that has no text yet
    ctaTitle: string;
    ctaBody: string;
  };
  notFound: { title: string; home: string };
  footer: {
    work: string;
    caseStudies: string;
    blog: string;
    services: string;
    process: string;
    stack: string;
    languages: string;
    languageList: string[];
    social: string;
    email: string;
  };
};
