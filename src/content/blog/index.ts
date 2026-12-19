import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { marked } from "marked";
import { locales, type Locale } from "@/i18n";

// Blog posts are Markdown files in src/content/blog/<language>/<slug>.md.
// A translation of a post uses the same file name in another language folder.
// Each file starts with a front matter block:
//
// ---
// title: From 20 seconds to 0.4: fixing a slow query
// description: One or two sentences for search results and social cards (~155 characters).
// date: 2026-12-20
// updated: 2026-12-28        (optional)
// tags: PostgreSQL, Performance  (optional)
// period: 2019–2021         (optional: the years the post is about; shown instead of the date)
// draft: true                (optional: hides the post everywhere)
// ---

export type Post = {
  slug: string;
  locale: Locale;
  title: string;
  description: string;
  date: string; // YYYY-MM-DD
  updated?: string;
  period?: string; // shown in place of the date, e.g. 2019–2021
  tags: string[];
  html: string;
  stub: boolean; // no text yet: listed, but the page says "coming soon" and is kept out of search, sitemap and feed
  minutes: number; // reading time
};

const root = join(process.cwd(), "src/content/blog");
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function parse(file: string, locale: Locale, slug: string): Post | null {
  const raw = readFileSync(file, "utf8").replace(/\r\n/g, "\n");
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`${file}: missing front matter`);
  const meta: Record<string, string> = {};
  for (const line of m[1].split("\n")) {
    const i = line.indexOf(":");
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"(.*)"$/, "$1");
  }
  if (meta.draft === "true") return null;
  for (const key of ["title", "description", "date"]) {
    if (!meta[key]) throw new Error(`${file}: front matter needs "${key}"`);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(meta.date)) throw new Error(`${file}: date must be YYYY-MM-DD`);
  const body = m[2];
  const words = body.split(/\s+/).filter(Boolean).length;
  return {
    slug,
    locale,
    title: meta.title,
    description: meta.description,
    date: meta.date,
    updated: meta.updated || undefined,
    period: meta.period || undefined,
    tags: meta.tags ? meta.tags.split(",").map((t) => t.trim()).filter(Boolean) : [],
    html: marked.parse(body, { async: false, gfm: true }),
    stub: body.trim() === "",
    minutes: Math.max(1, Math.round(words / 220)),
  };
}

// Where a post sits in time: its period if it has one ("September 2026", "Late 2021" > "Mid 2021" > "Early 2021" > "2019–2021"),
// otherwise its publish date. The list runs newest first by this.
const MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];

function timeRank(post: { date: string; period?: string }): number {
  const { period } = post;
  if (!period) {
    const d = new Date(`${post.date}T00:00:00Z`);
    const start = Date.UTC(d.getUTCFullYear(), 0, 1);
    return d.getUTCFullYear() + (d.getTime() - start) / (366 * 86400000);
  }
  const year = Number(period.match(/\d{4}/)?.[0] ?? 0);
  const month = MONTHS.findIndex((m) => new RegExp(`\\b${m}`, "i").test(period));
  if (month >= 0) return year + (month + 0.5) / 12;
  const part = /late|second half/i.test(period) ? 0.75 : /mid/i.test(period) ? 0.5 : /early|first half/i.test(period) ? 0.25 : 0;
  return year + part;
}

// Sort order for lists: newest first by timeRank, then publish date, then slug.
export function newestFirst(a: Post, b: Post): number {
  return timeRank(b) - timeRank(a) || b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug);
}

// All published posts, newest first (see timeRank). Read once per build (re-read on every request in development).
let cache: Post[] | undefined;
export function allPosts(): Post[] {
  if (cache && process.env.NODE_ENV === "production") return cache;
  const posts: Post[] = [];
  for (const locale of locales) {
    const dir = join(root, locale);
    if (!existsSync(dir)) continue;
    for (const name of readdirSync(dir)) {
      if (!name.endsWith(".md")) continue;
      const slug = name.slice(0, -3);
      if (!SLUG.test(slug)) throw new Error(`${dir}/${name}: file names must be lowercase words joined by dashes`);
      const post = parse(join(dir, name), locale, slug);
      if (post) posts.push(post);
    }
  }
  cache = posts.sort(
newestFirst);
  return cache;
}

export function postsIn(locale: Locale): Post[] {
  return allPosts().filter((p) => p.locale === locale);
}

export function getPost(locale: Locale, slug: string): Post | undefined {
  return allPosts().find((p) => p.locale === locale && p.slug === slug);
}

// Languages a post is written in.
export function translationsOf(slug: string): Locale[] {
  return allPosts().filter((p) => p.slug === slug).map((p) => p.locale);
}
