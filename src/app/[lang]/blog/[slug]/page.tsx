import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Sections";
import { JsonLd } from "@/components/JsonLd";
import { getCopy, getLocale } from "@/content/copy";
import { getPost, postsIn, translationsOf } from "@/content/blog";
import { formatDate } from "@/content/blog/format";
import { defaultLocale, localePath, locales, ogLocales, type Locale } from "@/i18n";
import { site } from "@/content/site";

// Every post is prerendered (see generateStaticParams) and the site links with plain <a> tags, so there are no
// client-side navigations to make instant. The page needs the slug at the top to pick the post, its metadata
// and the language menu, so it opts out of the instant-navigation check instead of wrapping itself in Suspense.
export const instant = false;

// One static page per post and language it is written in. A language without posts gets a placeholder,
// because the build needs at least one; it has no post, so it renders the 404 page.
export async function generateStaticParams({ params }: { params: { lang: string } }) {
  const slugs = postsIn(params.lang as Locale).map((p) => ({ slug: p.slug }));
  return slugs.length ? slugs : [{ slug: "no-posts-yet" }];
}

async function load(params: PageProps<"/[lang]/blog/[slug]">["params"]) {
  const [locale, { slug }] = await Promise.all([getLocale(), params]);
  const post = getPost(locale, slug);
  if (!post) notFound();
  return { locale, post };
}

export async function generateMetadata({ params }: PageProps<"/[lang]/blog/[slug]">): Promise<Metadata> {
  const [{ locale, post }, t] = await Promise.all([load(params), getCopy()]);
  const path = localePath(locale, `/blog/${post.slug}`);
  const langs = translationsOf(post.slug);
  const languages: Record<string, string> = Object.fromEntries(langs.map((l) => [l, localePath(l, `/blog/${post.slug}`)]));
  if (langs.includes(defaultLocale)) languages["x-default"] = localePath(defaultLocale, `/blog/${post.slug}`);
  return {
    title: `${post.title} · ${t.name}`,
    description: post.description,
    keywords: post.tags,
    alternates: { canonical: path, languages, types: { "application/rss+xml": localePath(locale, "/blog/feed.xml") } },
    openGraph: {
      type: "article",
      url: path,
      title: post.title,
      description: post.description,
      locale: ogLocales[locale],
      alternateLocale: langs.filter((l) => l !== locale).map((l) => ogLocales[l]),
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [site.linkedin],
      tags: post.tags,
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.description },
    ...(post.stub && { robots: { index: false, follow: true } }),
  };
}

export default async function BlogPost({ params }: PageProps<"/[lang]/blog/[slug]">) {
  const [{ locale, post }, t] = await Promise.all([load(params), getCopy()]);
  const url = `${site.url}${localePath(locale, `/blog/${post.slug}`)}`;
  const home = localePath(locale);
  // Language menu: the post where it is translated, otherwise that language's blog.
  const translated = new Set(translationsOf(post.slug));
  const paths = Object.fromEntries(
    locales.map((l) => [l, translated.has(l) ? localePath(l, `/blog/${post.slug}`) : localePath(l, "/blog")]),
  );
  return (
    <>
      <Nav light paths={paths} />
      <main className="blog pad">
        <article className="post">
          <a className="back" href={localePath(locale, "/blog")}>← {t.blog.allPosts}</a>
          <header>
            <h1>{post.title}</h1>
            <p className="lead">{post.description}</p>
            <small>
              {t.name} · {post.period ?? <>{t.blog.published} <time dateTime={post.date}>{formatDate(post.date, locale)}</time></>}
              {!post.period && post.updated && <> · {t.blog.updated} <time dateTime={post.updated}>{formatDate(post.updated, locale)}</time></>}
              {!post.stub && <>{" · "}{t.blog.minutes(post.minutes)}</>}
            </small>
          </header>
          {post.stub ? <p className="soon">{t.blog.soon}</p> : <div className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />}
          {post.tags.length > 0 && <ul className="ptags">{post.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>}
          <aside className="pcta">
            <h2>{t.blog.ctaTitle}</h2>
            <p>{t.blog.ctaBody}</p>
            <div className="acts">
              <a className="btn o" href={`${home}#contact`}>{t.hero.cta}</a>
              {site.booking && (
                <a className="book" href={site.booking} target="_blank" rel="noopener noreferrer">{t.contact.book} ↗</a>
              )}
            </div>
          </aside>
        </article>
      </main>
      <Footer />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "@id": `${url}#post`,
          mainEntityOfPage: url,
          url,
          headline: post.title,
          description: post.description,
          inLanguage: locale,
          datePublished: post.date,
          dateModified: post.updated ?? post.date,
          keywords: post.tags.join(", "),
          image: `${site.url}/${locale}/opengraph-image/card`,
          author: { "@type": "Person", "@id": `${site.url}/#person`, name: site.name, url: `${site.url}/`, sameAs: [site.linkedin] },
          publisher: { "@type": "Person", "@id": `${site.url}/#person`, name: site.name },
          isPartOf: { "@type": "Blog", "@id": `${site.url}${localePath(locale, "/blog")}#blog` },
        }}
      />
    </>
  );
}
