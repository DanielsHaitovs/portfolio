import { getCopy, getLocale } from "@/content/copy";
import { localeNames, localePath, locales, type Locale } from "@/i18n";

// Language menu in the nav. Plain links, no JavaScript: each language is its own static page.
// `path` is the current page without its language prefix, so the menu links to the same page in each language.
// `paths` overrides the link for some languages, e.g. the blog index when a post isn't translated.
export async function LanguageSwitch({ path = "/", paths = {} }: { path?: string; paths?: Partial<Record<Locale, string>> }) {
  const [locale, t] = await Promise.all([getLocale(), getCopy()]);
  return (
    <details className="lang">
      <summary>
        <span className="sr-only">{t.nav.language}: {localeNames[locale]} </span>
        <span aria-hidden="true">{locale}</span>
      </summary>
      <ul>
        {locales.map((l) => (
          <li key={l}>
            <a
              href={paths[l] ?? localePath(l, path)}
              hrefLang={l}
              lang={l}
              aria-current={l === locale ? "page" : undefined}
            >
              <b>{l}</b>
              {localeNames[l]}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
