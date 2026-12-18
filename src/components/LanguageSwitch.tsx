import { getCopy, getLocale } from "@/content/copy";
import { localeNames, localePath, locales } from "@/i18n";

// Language menu in the nav. Plain links, no JavaScript: each language is its own static page.
// `path` is the current page without its language prefix, so the menu links to the same page in each language.
export async function LanguageSwitch({ path = "/" }: { path?: string }) {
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
              href={localePath(l, path)}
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
