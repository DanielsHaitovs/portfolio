# Daniels Haitovs portfolio (Next.js)

Next.js 16 (App Router) + TypeScript. Static page, no backend.

## Run locally
Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production check
```

## Run with Docker
Needs Docker Desktop.

```bash
docker compose up dev          # dev server with hot reload -> http://localhost:3000
docker compose up --build prod # production build           -> http://localhost:4000
```

- `dev` mounts your source folder, so edits show up live. After changing
  `package.json`, rebuild with `docker compose build dev`.
- `prod` builds the same small standalone server that would run in production.
- Stop with `Ctrl+C`, or `docker compose down`.

## Edit content
All text, prices, case studies, numbers and FAQ are in `src/content/site.ts`.
Change `site.url` once your domain is live (used for SEO/OpenGraph).

## SEO
- Set `NEXT_PUBLIC_SITE_URL` (e.g. `https://danielshaitovs.dev`) in Vercel/Docker env. It drives canonical URLs, sitemap, robots and social cards.
- Generated: `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, `/opengraph-image` (share card), `/icon.svg`, `/apple-icon`.
- JSON-LD (schema.org): WebSite, Person, ProfessionalService (EU countries served, services with EUR prices), FAQPage. Source: `src/components/StructuredData.tsx`.
- After deploying: add the domain in Google Search Console and Bing Webmaster Tools and submit the sitemap.
- Add a headshot URL to `site.photo` to show it in search results.

## Structure
- `src/app/layout.tsx` – fonts (self-hosted via next/font), SEO metadata
- `src/app/page.tsx` – page composition
- `src/app/globals.css` – all styles
- `src/components/HeroScene.tsx` – 3D hero (three.js, loaded only on screens ≥760px, skipped with reduced motion)
- `src/components/Stage.tsx` – scroll-linked phone + tiles
- `src/components/ParticleField.tsx` – particles behind FAQ

## Deploy (free)
1. Push this folder to a GitHub repo.
2. Go to vercel.com → Add New Project → import the repo → Deploy. No settings needed.
3. In Vercel → Settings → Domains, add your domain (e.g. danielshaitovs.dev).
