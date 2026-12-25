# Daniels Haitovs portfolio (Next.js)

Next.js 16 (App Router) + TypeScript. Static page, no backend.

## Run locally
Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production check
```

For another port, add it to the command: `npm run dev -- --port 3100` or `npm start -- --port 4100`.

## Run with Docker
Needs Docker Desktop.

```bash
docker compose up dev          # dev server with hot reload -> http://localhost:3000
docker compose up --build prod # production build           -> http://localhost:4000
```

- To use other ports, set `DEV_PORT` and `PROD_PORT` in `.env` (copy `.env.example` if you have none), then run
  the same command again. The server's own log still says port 3000, its port inside the container.
- `dev` mounts your source folder, so edits show up live. After changing
  `package.json`, rebuild with `docker compose build dev`.
- `dev` checks for file changes once a second (`WATCH_POLL_MS` in `compose.yaml`), because
  file events from Windows/macOS don't reach the container.
- `prod` builds the same small standalone server that would run in production.
- Stop with `Ctrl+C`, or `docker compose down`.

## Edit content
The site is served in English at `/` and in German, Dutch, Latvian and Russian at `/de`, `/nl`, `/lv` and `/ru`.
- Text in each language: `src/content/copy/<language>.ts` (`en.ts`, `de.ts`, `nl.ts`, `lv.ts`, `ru.ts`). Change English first, then the same line in the other files. TypeScript fails the build if a language misses a field.
- Facts that are the same in every language (email, links, prices, tech tags, footer stack): `src/content/site.ts`.
- Languages, their names and URL prefixes: `src/i18n.ts`.

## Blog
- Posts are Markdown files: `src/content/blog/<language>/<slug>.md`, e.g. `src/content/blog/en/slow-query.md` is served at `/blog/slow-query`. The file name is the URL, lowercase words joined by dashes.
- A translation uses the same file name in another language folder (`src/content/blog/de/slow-query.md` → `/de/blog/slow-query`). The pages link to each other with `hreflang`.
- Each file starts with front matter: `title`, `description` (~155 characters, used by Google and social cards), `date` (YYYY-MM-DD), and optionally `updated`, `tags` (comma-separated), `period` (the years a post is about, e.g. `2019–2021`, shown in place of the date) and `draft: true` (hides the post).
- Blog pages in a language without its own posts list the English posts and are kept out of search results until they have one.
- Generated per language: blog index, post pages with Article structured data, RSS feed at `/blog/feed.xml`, sitemap entries.

## SEO
- Set `NEXT_PUBLIC_SITE_URL` (e.g. `https://danielshaitovs.dev`) in the Vercel env, or in your shell or `.env` before `docker compose build prod`. It is baked in at build time and drives canonical URLs, sitemap, robots and social cards.
- Generated: `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, `/opengraph-image` (share card; one per language at `/<lang>/opengraph-image/card`), `/icon.svg`, `/apple-icon`.
- Every language has its own canonical URL, `hreflang` links to the others (plus `x-default` = English) and a sitemap entry.
- JSON-LD (schema.org): WebSite, Person, ProfessionalService (EU countries served, services with EUR prices), FAQPage, in the page's language. Source: `src/components/StructuredData.tsx`.
- After deploying: add the domain in Google Search Console and Bing Webmaster Tools and submit the sitemap.
- Add a headshot URL to `site.photo` to show it in search results.

## Structure
- `src/app/[lang]/layout.tsx` – fonts (self-hosted via next/font), SEO metadata
- `src/app/[lang]/page.tsx` – page composition; `[lang]/not-found.tsx` – 404 page in each language
- `src/app/[lang]/blog/` – blog index, post page and RSS feed; `src/content/blog/index.ts` reads the Markdown files
- `src/components/LanguageSwitch.tsx` – language menu in the nav (plain links, no JavaScript)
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
