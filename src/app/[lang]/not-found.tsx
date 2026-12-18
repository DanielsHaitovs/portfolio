import { getCopy, getLocale } from "@/content/copy";
import { localePath } from "@/i18n";

export default async function NotFound() {
  const [locale, t] = await Promise.all([getLocale(), getCopy()]);
  return (
    <main className="nf pad">
      <p className="mono">404</p>
      <h1>{t.notFound.title}</h1>
      <a className="btn o" href={localePath(locale)}>{t.notFound.home}</a>
    </main>
  );
}
