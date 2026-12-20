import Image from "next/image";
import { caseTags, footerStack, productTags, servicePrices, site } from "@/content/site";
import { getCopy, getLocale } from "@/content/copy";
import { localePath } from "@/i18n";
import type { CaseText, Copy } from "@/content/copy/types";
import { Stage } from "./Stage";
import { CopyEmail } from "./CopyEmail";
import { ParticleField } from "./ParticleField";

export async function Intro() {
  const t = await getCopy();
  return (
    <section className="cream pad">
      <p className="stars" aria-hidden="true">******</p>
      <p className="intro">{t.intro}</p>
      <Stage bigWord={t.bigWord} scale={t.bigWordScale} scaleMobile={t.bigWordScaleMobile} labels={t.stage} />
      <p className="outro">{t.outro}</p>
      <p className="stars" aria-hidden="true" style={{ paddingTop: 20 }}>******</p>
    </section>
  );
}

function CaseList({ items, tags }: { items: CaseText[]; tags: string[][] }) {
  return items.map((c, i) => (
    <article className="cs" key={c.title}>
      <div><small>{c.meta}</small><h3>{c.title}</h3></div>
      <div><p>{c.body}</p><div className="res">{c.result}</div></div>
      <ul>{(tags[i] ?? []).map((tag) => <li key={tag}>{tag}</li>)}</ul>
    </article>
  ));
}

export async function Work() {
  const { work, cases, products } = await getCopy();
  return (
    <section className="work pad" id="work">
      <div className="hd">
        <h2>{work.heading}</h2>
        <p>{work.sub}</p>
      </div>
      <CaseList items={cases} tags={caseTags} />
      <div className="hd own" id="products">
        <h2>{work.ownHeading}</h2>
        <p>{work.ownSub}</p>
      </div>
      <CaseList items={products} tags={productTags} />
    </section>
  );
}

export async function Numbers() {
  const { numbers } = await getCopy();
  return (
    <section className="nums pad">
      <div className="ng">
        {numbers.map(([n, label]) => (
          <div className="nc" key={label}><b>{n}</b><span>{label}</span></div>
        ))}
      </div>
    </section>
  );
}

export async function About() {
  const { about } = await getCopy();
  return (
    <section className="about pad" id="about">
      <Image src={site.photo} alt={about.photoAlt} width={360} height={360} sizes="(max-width: 700px) 60vw, 360px" />
      <div>
        <h2>{about.heading}</h2>
        {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
      </div>
    </section>
  );
}

// Price label of a service in the page's language, e.g. "from €400" or "ab 400 €".
export function servicePrice(t: Copy, i: number): string {
  const p = servicePrices[i];
  if (!p) return "";
  return "hourly" in p ? t.price.hourly(p.hourly) : t.price.from(p.from);
}

export async function Services() {
  const t = await getCopy();
  return (
    <section className="svc pad" id="services">
      <div className="hd">
        <h2>{t.servicesSection.heading}</h2>
        <p>{t.servicesSection.sub}</p>
      </div>
      <div className="sg">
        {t.services.map((s, i) => (
          <div className={`sv${s.hot ? " hot" : ""}`} key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
            <ul>{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
            <div className="pr"><b>{servicePrice(t, i)}</b><a href="#contact">{t.servicesSection.start} →</a></div>
          </div>
        ))}
      </div>
    </section>
  );
}

export async function Contact() {
  const { contact, steps, faq } = await getCopy();
  return (
    <section className="dark pad" id="contact">
      <ParticleField />
      <div className="dg">
        <div>
          <h2>{contact.stepsHeading}</h2>
          <div className="steps">
            {steps.map(([title, d], i) => (
              <div className="stp" key={title}><b>{i + 1}</b><div><strong>{title}</strong><span>{d}</span></div></div>
            ))}
          </div>
          <h2 style={{ marginBottom: 16 }}>{contact.sendHeading}</h2>
          <CopyEmail email={site.email} copyLabel={contact.copyEmail} copiedLabel={contact.copied} />
          {contact.note && <p className="note">{contact.note}</p>}
          {site.booking && (
            <a className="book" href={site.booking} target="_blank" rel="noopener noreferrer">{contact.book} ↗</a>
          )}
        </div>
        <div id="faq">
          <h2>{contact.faqHeading}</h2>
          {faq.map(([q, a]) => (
            <details key={q}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </div>
      </div>
    </section>
  );
}

export async function Footer({ onHome = false }: { onHome?: boolean }) {
  const [locale, { footer, role, name }] = await Promise.all([getLocale(), getCopy()]);
  const home = onHome ? "" : localePath(locale);
  return (
    <footer className="pad">
      <div>
        <h3>{footer.work}</h3>
        <a href={`${home}#work`}>{footer.caseStudies}</a>
        <a href={`${home}#services`}>{footer.services}</a>
        <a href={localePath(locale, "/blog")}>{footer.blog}</a>
        <a href={`${home}#contact`}>{footer.process}</a>
      </div>
      <div><h3>{footer.stack}</h3>{footerStack.map((s) => <span key={s}>{s}</span>)}</div>
      <div><h3>{footer.languages}</h3>{footer.languageList.map((s) => <span key={s}>{s}</span>)}</div>
      <div><h3>{footer.social}</h3><a href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href={`mailto:${site.email}`}>{footer.email}</a></div>
      <div className="fc"><span>{name}</span><span style={{ color: "#888" }}>{role}<br />{site.location} · © 2026</span></div>
    </footer>
  );
}
