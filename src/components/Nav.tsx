import { site } from "@/content/site";
import { getCopy } from "@/content/copy";
import { LinkedInIcon } from "./LinkedInIcon";
import { LanguageSwitch } from "./LanguageSwitch";

export async function Nav() {
  const t = await getCopy();
  return (
    <nav>
      <a className="logo" href="#top" aria-label={`${site.name}, ${t.nav.home}`}>
        <i></i>
        <span>{site.handle}</span>
      </a>
      <div className="pills">
        <a href="#work">{t.nav.work}</a>
        <a href="#services">{t.nav.services}</a>
        <a href="#faq">{t.nav.faq}</a>
      </div>
      <div className="rt">
        <LanguageSwitch />
        <a href="#contact">{t.nav.hire}</a>
        <a className="ic" href={site.linkedin} aria-label={t.nav.linkedin} target="_blank" rel="noopener noreferrer">
          <LinkedInIcon />
        </a>
      </div>
    </nav>
  );
}
