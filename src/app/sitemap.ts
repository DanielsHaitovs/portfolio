import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { allPosts, postsIn, translationsOf } from "@/content/blog";
import { defaultLocale, languageAlternates, localePath, locales, type Locale } from "@/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const home = locales.map((locale) => ({
    url: `${site.url}${localePath(locale)}`,
    lastModified: new Date("2026-12-18"), // bump when content changes
    changeFrequency: "monthly" as const,
    priority: locale === defaultLocale ? 1 : 0.9,
    alternates: { languages: languageAlternates("/", site.url) },
  }));

  // Blog index only in languages that have posts of their own (the others are noindex).
  const withPosts = locales.filter((l) => postsIn(l).length > 0);
  const blogLanguages = Object.fromEntries(withPosts.map((l) => [l, `${site.url}${localePath(l, "/blog")}`]));
  const blog = withPosts.map((locale) => ({
    url: `${site.url}${localePath(locale, "/blog")}`,
    lastModified: new Date(postsIn(locale)[0].updated ?? postsIn(locale)[0].date),
    changeFrequency: "weekly" as const,
    priority: 0.7,
    alternates: { languages: blogLanguages },
  }));

  const posts = allPosts().filter((post) => !post.stub).map((post) => {
    const path = (l: Locale) => `${site.url}${localePath(l, `/blog/${post.slug}`)}`;
    return {
      url: path(post.locale),
      lastModified: new Date(post.updated ?? post.date),
      changeFrequency: "yearly" as const,
      priority: 0.6,
      alternates: { languages: Object.fromEntries(translationsOf(post.slug).map((l) => [l, path(l)])) },
    };
  });

  return [...home, ...blog, ...posts];
}
