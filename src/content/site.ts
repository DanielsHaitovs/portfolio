// Facts that are the same in every language: contact details, prices, tech names.
// Translated text lives in src/content/copy/<language>.ts. Edit English first, then the other languages.

export const site = {
  name: "Daniels Haitovs",
  handle: "daniels.haitovs",
  location: "Riga, Latvia",
  email: "dnaforsolutions@gmail.com",
  linkedin: "https://www.linkedin.com/in/daniels-haitovs-b3607616b/",
  hourlyRate: 80, // EUR, shown on the site in each language's format
  // Cal.com booking page. When set, the contact section and blog posts show a "Book a call" button.
  booking: "https://cal.com/daniels-haitovs-eakzdl/30min",
  // Set NEXT_PUBLIC_SITE_URL to the live domain (used for canonical URLs, sitemap, social cards).
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://danielshaitovs.dev").replace(/\/$/, ""),
  city: "Riga",
  country: "LV",
  photo: "/profile_image.jpg", // file in /public; shown in the About section and in Google results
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

// Prices of the three services, in the same order as `services` in the copy files.
// `from` is a fixed price starting point, `hourly` an hourly rate. Both in EUR.
export const servicePrices: ({ from: number } | { hourly: number })[] = [
  { from: 400 },
  { from: 250 },
  { hourly: site.hourlyRate },
];

// Tech tags for each case study and own product, in the same order as in the copy files.
// Tags stay in English in every language: they are names clients search for.
export const caseTags: string[][] = [
  ["Node.js", "TypeScript", "NestJS", "Next.js", "PostgreSQL", "MongoDB", "Prisma", "Redis", "BullMQ", "Pub/Sub", "Dead-letter queue", "Microservices", "Python", "TanStack Query", "nuqs", "SSR", "Docker", "Kubernetes", "Argo", "GCP", "Cloudflare", "Grafana", "Prometheus", "Loki", "k6", "Playwright", "Cucumber", "Jest", "Penetration testing", "CI/CD", "Git/GitLab", "Figma", "InDesign", "BrowserStack", "Unit tests", "Integration tests", "E2E tests", "Stress testing"],
  ["NestJS", "Next.js", "TypeScript", "BigCommerce", "Magento 2", "Adobe", "Strapi", "Stripe", "DHL API", "Amazon", "Facebook (Meta)", "Elasticsearch", "REST APIs", "Microservices", "Python", "PHP", "Docker", "Rancher", "CI/CD", "Git/GitLab", "Figma", "InDesign", "BrowserStack", "Unit tests", "Integration tests", "E2E tests", "Stress testing", "Penetration testing"],
  ["Magento 2", "PHP", "ScandiPWA", "React", "GraphQL", "MySQL", "Elasticsearch", "Varnish", "Kibana", "ReadyMage", "ERP", "Farfetch", "Miinto", "Koongo", "Moneo", "B2B", "SEO", "Google Search Console", "Docker", "CI/CD", "Git/GitLab", "Google APIs", "Figma", "InDesign", "BrowserStack", "Unit tests", "Integration tests", "E2E tests", "Stress testing", "Penetration testing"],
  ["Magento 2.3/2.4", "PHP", "MySQL", "Elasticsearch", "JavaScript", "jQuery", "Knockout.js", "LESS/CSS", "Multi-store", "Multi-theme", "Custom modules", "Admin customisation", "Amasty", "Mageplaza", "Third-party extensions", "Klarna", "Google Search Console", "Docker", "CI/CD", "Git/GitLab", "Figma", "InDesign", "BrowserStack", "Unit tests", "Integration tests", "E2E tests", "Stress testing", "Penetration testing"],
  ["Next.js", "React", "TypeScript", "Waavo API", "Paysera", "REST APIs", "SSR", "Core Web Vitals", "SEO", "TanStack Query", "nuqs", "Docker", "CI/CD", "Git/GitLab", "Figma", "InDesign", "BrowserStack", "Unit tests", "Integration tests", "E2E tests", "Stress testing", "Penetration testing"],
  ["Next.js", "React", "TypeScript", "REST API", "SMTP", "SSR", "Core Web Vitals", "SEO", "Google Analytics", "Google Search Console", "UI/UX design", "Docker", "CI/CD", "Git/GitLab", "Google APIs", "Figma", "InDesign", "BrowserStack", "Unit tests", "Integration tests", "E2E tests", "Stress testing", "Penetration testing"],
];

export const productTags: string[][] = [
  ["Nx", "pnpm", "NestJS", "Fastify", "Next.js", "React", "TypeScript", "PostgreSQL", "MongoDB", "Redis", "RabbitMQ", "BullMQ", "TypeORM", "Microservices", "DDD", "Multi-tenancy", "MFA", "mTLS", "Swagger", "OpenTelemetry", "Prometheus", "Grafana", "Loki", "Tempo", "Traefik", "Nginx", "Docker", "Kubernetes", "Jest", "Playwright", "Mailpit", "CI/CD", "Git", "Spec Kit", "Claude Code", "MCP", "Unit tests", "Integration tests", "E2E tests", "Stress testing", "Penetration testing"],
  ["Next.js", "React", "NestJS", "TypeScript", "PostgreSQL", "LLM", "Zod", "Tailwind", "shadcn/ui", "PDF and Excel parsing", "TOTP", "Vitest", "Playwright", "Docker", "Spec Kit", "Claude Code", "Agent skills", "Unit tests", "Integration tests", "E2E tests", "Stress testing", "Penetration testing"],
  ["NestJS", "Next.js", "React", "TypeScript", "PostgreSQL", "TypeORM", "Claude API", "Anthropic SDK", "WebSockets", "RSS", "Recharts", "SWR", "Zod", "Interactive Brokers API", "Vitest", "Playwright", "Docker", "Agent skills", "Claude Code", "Unit tests", "Integration tests", "E2E tests", "Stress testing", "Penetration testing"],
  ["Blender", "Python", "ComfyUI", "Pixal3D", "Image-to-3D", "Local AI", "Rigging", "3D animation", "YouTube"],
  ["NestJS", "Next.js", "PostgreSQL", "Node.js", "TypeScript", "Webhooks", "Google Tag Manager", "TOTP", "Cloudflare"],
];

// Tech names in the footer's "Stack" column.
export const footerStack = ["TypeScript · Node.js", "NestJS · Next.js", "React", "PostgreSQL · Redis", "Magento 2 · PHP"];
