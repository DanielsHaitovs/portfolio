import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Sections";
import { JsonLd } from "@/components/JsonLd";
import { getCopy, getLocale } from "@/content/copy";
import { postsIn, type Post } from "@/content/blog";
import type { Copy } from "@/content/copy/types";
import { formatDate } from "@/content/blog/format";
import { defaultLocale, localePath, locales, type Locale } from "@/i18n";
import { site } from "@/content/site";

export async function generateMetadata(): Promise<Metadata> {
  const [locale, t] = await Promise.all([getLocale(), getCopy()]);
  const path = localePath(locale, "/blog");
  // A language with no posts of its own only lists English ones: keep it out of search results.
  const own = postsIn(locale).length > 0;
  const withPosts = locales.filter((l) => postsIn(l).length > 0);
  return {
    title: t.blog.title,
    description: t.blog.sub,
    alternates: {
      canonical: path,
      languages: Object.fromEntries(withPosts.map((l) => [l, localePath(l, "/blog")])),
      types: { "application/rss+xml": localePath(locale, "/blog/feed.xml") },
    },
    openGraph: { type: "website", url: path, title: t.blog.title, description: t.blog.sub },
    twitter: { title: t.blog.title, description: t.blog.sub },
    ...(own ? {} : { robots: { index: false, follow: true } }),
  };
}

export default async function BlogIndex() {
  const [locale, t] = await Promise.all([getLocale(), getCopy()]);
  const own = postsIn(locale);
  // English posts that aren't translated into this language yet, marked as English.
  const ownSlugs = new Set(own.map((p) => p.slug));
  const fallback = locale === defaultLocale ? [] : postsIn(defaultLocale).filter((p) => !ownSlugs.has(p.slug));
  const posts = [...own, ...fallback].sort((a, b) => b.date.localeCompare(a.date));
  const url = `${site.url}${localePath(locale, "/blog")}`;
  return (
    <>
      <Nav light path="/blog" />
      <main className="blog pad">
        <header className="bh">
          <h1>{t.blog.heading}</h1>
          <p>{t.blog.sub}</p>
        </header>
        {posts.length === 0 ? (
          <p className="empty">{t.blog.empty}</p>
        ) : (
          <ul className="posts">
            {posts.map((p) => <PostCard key={`${p.locale}/${p.slug}`} post={p} pageLocale={locale} t={t} />)}
          </ul>
        )}
      </main>
      <Footer />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          "@id": `${url}#blog`,
          url,
          name: t.blog.title,
          description: t.blog.sub,
          inLanguage: locale,
          author: { "@type": "Person", "@id": `${site.url}/#person`, name: site.name },
          blogPost: own.map((p) => ({
            "@type": "BlogPosting",
            headline: p.title,
            url: `${site.url}${localePath(p.locale, `/blog/${p.slug}`)}`,
            datePublished: p.date,
          })),
        }}
      />
    </>
  );

}

function PostCard({ post, pageLocale, t }: { post: Post; pageLocale: Locale; t: Copy }) {
  const other = post.locale !== pageLocale;
  const lang = other ? post.locale : undefined;
  return (
    <li>
      <a href={localePath(post.locale, `/blog/${post.slug}`)} hrefLang={lang}>
        <small>
          {post.period ?? <time dateTime={post.date}>{formatDate(post.date, pageLocale)}</time>}{!post.stub && <> · {t.blog.minutes(post.minutes)}</>}
          {other && <> · {t.blog.inEnglish}</>}
        </small>
        <h2 lang={lang}>{post.title}</h2>
        <p lang={lang}>{post.description}</p>
      </a>
    </li>
  );
}
