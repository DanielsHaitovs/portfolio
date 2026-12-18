import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { languageAlternates, localePath, locales } from "@/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = languageAlternates("/", site.url);
  return locales.map((locale) => ({
    url: `${site.url}${localePath(locale)}`,
    lastModified: new Date("2026-12-18"), // bump when content changes
    changeFrequency: "monthly",
    priority: locale === "en" ? 1 : 0.9,
    alternates: { languages },
  }));
}
