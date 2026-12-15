import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${site.url}/`,
      lastModified: new Date("2026-12-15"), // bump when content changes
      changeFrequency: "monthly",
      priority: 1,
      alternates: { languages: { en: `${site.url}/` } },
    },
  ];
}
