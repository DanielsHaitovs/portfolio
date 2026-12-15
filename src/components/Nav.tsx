"use client";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { LinkedInIcon } from "./LinkedInIcon";

// Switches to the light style while the cream sections are under the nav.
export function Nav() {
  const [light, setLight] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("top");
    const dark = document.getElementById("contact");
    let ticking = false;
    const update = () => {
      ticking = false;
      if (!hero || !dark) return;
      const y = 40;
      setLight(hero.getBoundingClientRect().bottom < y && dark.getBoundingClientRect().top > y);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    if (scrollY > 0) onScroll(); // reload mid-page; nothing to do at the top
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={light ? "lt" : undefined}>
      <a className="logo" href="#top" aria-label={`${site.name}, home`}>
        <i></i>
        <span>{site.handle}</span>
      </a>
      <div className="pills">
        <a href="#work">Work</a>
        <a href="#services">Services</a>
        <a href="#faq">FAQ</a>
      </div>
      <div className="rt">
        <a href="#contact">Hire me</a>
        <a className="ic" href={site.linkedin} aria-label="LinkedIn profile" target="_blank" rel="noopener noreferrer">
          <LinkedInIcon />
        </a>
      </div>
    </nav>
  );
}
