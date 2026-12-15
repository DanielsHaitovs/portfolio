"use client";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { Orb } from "./Orb";

// Sticky "hire" bar: shows after the hero, hides near the footer.
export function HireBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("top");
    const foot = document.querySelector("footer");
    let ticking = false;
    const update = () => {
      ticking = false;
      if (!hero || !foot) return;
      const past = scrollY > hero.offsetHeight * 0.7;
      const nearEnd = foot.getBoundingClientRect().top < innerHeight - 40;
      setShow(past && !nearEnd);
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
    <div className={`bar${show ? " on" : ""}`} aria-hidden={!show}>
      <Orb color="#111" />
      <div><b>{site.name}</b>{site.role}</div>
      <a href="#contact" tabIndex={show ? 0 : -1}>Hire — {site.rate}</a>
    </div>
  );
}
