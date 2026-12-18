// Languages the site is served in. English lives at "/", the others at "/de", "/nl", "/lv" and "/ru".
export const locales = ["en", "de", "nl", "lv", "ru"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const isLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

// Name of each language in that language, for the language switcher.
export const localeNames: Record<Locale, string> = {
  en: "English",
  de: "Deutsch",
  nl: "Nederlands",
  lv: "Latviešu",
  ru: "Русский",
};

// Open Graph locale per language.
export const ogLocales: Record<Locale, string> = { en: "en_GB", de: "de_DE", nl: "nl_NL", lv: "lv_LV", ru: "ru_RU" };

// Path of a page in a language. `path` is the page path without a language prefix, e.g. "/" or "/blog".
export function localePath(locale: Locale, path = "/"): string {
  if (locale === defaultLocale) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

// hreflang map for a page, for metadata and the sitemap.
export function languageAlternates(path = "/", base = ""): Record<string, string> {
  const map: Record<string, string> = {};
  for (const l of locales) map[l] = `${base}${localePath(l, path)}`;
  map["x-default"] = `${base}${localePath(defaultLocale, path)}`;
  return map;
}
