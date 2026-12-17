import Image from "next/image";
import { about, cases, faq, products, footer, intro, numbers, outro, services, site, steps } from "@/content/site";
import { Stage } from "./Stage";
import { CopyEmail } from "./CopyEmail";
import { ParticleField } from "./ParticleField";

export function Intro() {
  return (
    <section className="cream pad">
      <p className="stars" aria-hidden="true">******</p>
      <p className="intro">{intro}</p>
      <Stage />
      <p className="outro">{outro}</p>
      <p className="stars" aria-hidden="true" style={{ paddingTop: 20 }}>******</p>
    </section>
  );
}

type Case = (typeof cases)[number];

function CaseList({ items }: { items: readonly Case[] }) {
  return items.map((c) => (
    <article className="cs" key={c.title}>
      <div><small>{c.meta}</small><h3>{c.title}</h3></div>
      <div><p>{c.body}</p><div className="res">{c.result}</div></div>
      <ul>{c.tags.map((t) => <li key={t}>{t}</li>)}</ul>
    </article>
  ));
}

export function Work() {
  return (
    <section className="work pad" id="work">
      <div className="hd">
        <h2>Selected work</h2>
        <p>Systems I designed, built and kept running, with real orders and real money going through them.</p>
      </div>
      <CaseList items={cases} />
      <div className="hd own" id="products">
        <h2>Own products</h2>
        <p>Products I design and build on my own, with AI built in where it helps.</p>
      </div>
      <CaseList items={products} />
    </section>
  );
}

export function Numbers() {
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

export function About() {
  return (
    <section className="about pad" id="about">
      <Image src={site.photo} alt={`Portrait of ${site.name}`} width={360} height={360} sizes="(max-width: 700px) 60vw, 360px" />
      <div>
        <h2>{about.heading}</h2>
        {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section className="svc pad" id="services">
      <div className="hd">
        <h2>Services</h2>
        <p>Fixed prices for small jobs, a fixed quote for bigger projects, or senior hands by the hour.</p>
      </div>
      <div className="sg">
        {services.map((s) => (
          <div className={`sv${s.hot ? " hot" : ""}`} key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
            <ul>{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
            <div className="pr"><b>{s.price}</b><a href="#contact">Start →</a></div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section className="dark pad" id="contact">
      <ParticleField />
      <div className="dg">
        <div>
          <h2>How a job runs</h2>
          <div className="steps">
            {steps.map(([t, d], i) => (
              <div className="stp" key={t}><b>{i + 1}</b><div><strong>{t}</strong><span>{d}</span></div></div>
            ))}
          </div>
          <h2 style={{ marginBottom: 16 }}>Send me the problem</h2>
          <CopyEmail email={site.email} />
          {site.booking && (
            <a className="book" href={site.booking} target="_blank" rel="noopener noreferrer">Book a 15-minute call ↗</a>
          )}
        </div>
        <div id="faq">
          <h2>FAQ</h2>
          {faq.map(([q, a]) => (
            <details key={q}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="pad">
      <div><h3>Work</h3><a href="#work">Case studies</a><a href="#services">Services</a><a href="#contact">Process</a></div>
      <div><h3>Stack</h3>{footer.stack.map((s) => <span key={s}>{s}</span>)}</div>
      <div><h3>Languages</h3>{footer.languages.map((s) => <span key={s}>{s}</span>)}</div>
      <div><h3>Social</h3><a href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href={`mailto:${site.email}`}>Email</a></div>
      <div className="fc"><span>{site.name}</span><span style={{ color: "#888" }}>{site.role}<br />{site.location} · © 2026</span></div>
    </footer>
  );
}
