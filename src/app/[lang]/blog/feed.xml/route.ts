import { postsIn } from "@/content/blog";
import { copies } from "@/content/copy";
import { isLocale, locales, localePath } from "@/i18n";
import { site } from "@/content/site";

// RSS feed of the posts in one language: /blog/feed.xml, /de/blog/feed.xml, ...
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function GET(_req: Request, { params }: RouteContext<"/[lang]/blog/feed.xml">) {
  const { lang } = await params;
  if (!isLocale(lang)) return new Response("Not found", { status: 404 });
  const t = copies[lang];
  const blog = `${site.url}${localePath(lang, "/blog")}`;
  const items = postsIn(lang)
    .filter((p) => !p.stub)
    .sort((a, b) => b.date.localeCompare(a.date)) // a feed goes by publish date
    .map((p) => {
      const link = `${site.url}${localePath(lang, `/blog/${p.slug}`)}`;
      return `<item><title>${esc(p.title)}</title><link>${link}</link><guid>${link}</guid><pubDate>${new Date(`${p.date}T08:00:00Z`).toUTCString()}</pubDate><description>${esc(p.description)}</description></item>`;
    })
    .join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${esc(t.blog.title)}</title><link>${blog}</link><description>${esc(t.blog.sub)}</description><language>${lang}</language><atom:link href="${blog}/feed.xml" rel="self" type="application/rss+xml"/>${items}</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
