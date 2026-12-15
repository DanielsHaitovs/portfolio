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
- `dev` checks for file changes once a second (`WATCH_POLL_MS` in `compose.yaml`), because
  file events from Windows/macOS don't reach the container.
- `prod` builds the same small standalone server that would run in production.
- Stop with `Ctrl+C`, or `docker compose down`.

## Edit content
All text, prices, case studies, numbers and FAQ are in `src/content/site.ts`.

## SEO
- Set `NEXT_PUBLIC_SITE_URL` (e.g. `https://danielshaitovs.dev`) in the Vercel env, or in your shell or `.env` before `docker compose build prod`. It is baked in at build time and drives canonical URLs, sitemap, robots and social cards.
- Generated: `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, `/opengraph-image` (share card), `/icon.svg`, `/apple-icon`.
- JSON-LD (schema.org): WebSite, Person, ProfessionalService (EU countries served, services with EUR prices), FAQPage. Source: `src/components/StructuredData.tsx`.
- After deploying: add the domain in Google Search Console and Bing Webmaster Tools and submit the sitemap.
- Add a headshot URL to `site.photo` to show it in search results.

## Structure
- `src/app/layout.tsx` – fonts (self-hosted via next/font), SEO metadata
- `src/app/page.tsx` – page composition
- `src/app/globals.css` – all styles
- `src/components/HeroScene.tsx` – starts the 3D hero (only on screens ≥760px, slower with reduced motion)
- `src/components/hero/` – the three.js scene, its tiles, and the web worker it runs in
- `src/components/Stage.tsx` – scroll-linked phone + tiles
- `src/components/ParticleField.tsx` – particles behind FAQ

## Performance
Lighthouse is 100 in all four categories on mobile and desktop. To keep it there:
- Measure the production build (`docker compose up --build prod`), never `dev`. Run it a few times, as a busy PC lowers the score.
- Keep three.js in the worker. On the main thread it costs about 10 points on desktop.
- Don't add `content-visibility` to more sections: it makes links like "Hire me" land in the wrong place.
- Don't wrap page sections in `<Suspense>`: the hero then stays invisible until JavaScript has run.

## Checks
`npm run lint`, `npm run typecheck` and `npm run build` run on every pull request (`.github/workflows/ci.yml`).

## Deploy (free)
1. Push this folder to a GitHub repo.
2. Go to vercel.com → Add New Project → import the repo → Deploy. No settings needed.
3. In Vercel → Settings → Domains, add your domain (e.g. danielshaitovs.dev).
