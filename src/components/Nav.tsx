import { site } from "@/content/site";
import { getCopy, getLocale } from "@/content/copy";
import { localePath, type Locale } from "@/i18n";
import { LinkedInIcon } from "./LinkedInIcon";
import { LanguageSwitch } from "./LanguageSwitch";

// `onHome`: the page is the home page, so section links stay on the page. Elsewhere they lead back to it.
// `path` and `paths` go to the language menu (see LanguageSwitch).
// `light`: the page starts on a cream background (the blog), so the nav uses dark buttons.
export async function Nav({
  onHome = false,
  light = false,
  path,
  paths,
}: { onHome?: boolean; light?: boolean; path?: string; paths?: Partial<Record<Locale, string>> }) {
  const [locale, t] = await Promise.all([getLocale(), getCopy()]);
  const home = onHome ? "" : localePath(locale);
  return (
    <nav className={light ? "light" : undefined}>
      <a className="logo" href={onHome ? "#top" : home} aria-label={`${site.name}, ${t.nav.home}`}>
        <i></i>
        <span>{site.handle}</span>
      </a>
      <div className="pills">
        <a href={`${home}#work`}>{t.nav.work}</a>
        <a href={`${home}#services`}>{t.nav.services}</a>
        <a href={localePath(locale, "/blog")}>{t.nav.blog}</a>
        <a href={`${home}#faq`}>{t.nav.faq}</a>
      </div>
      <div className="rt">
        <LanguageSwitch path={path} paths={paths} />
        <a href={`${home}#contact`}>{t.nav.hire}</a>
        <a className="ic" href={site.linkedin} aria-label={t.nav.linkedin} target="_blank" rel="noopener noreferrer">
          <LinkedInIcon />
        </a>
      </div>
    </nav>
  );
}
