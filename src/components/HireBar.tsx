"use client";
import { useEffect, useState } from "react";
import { Orb } from "./Orb";

// Sticky "hire" bar: shows after the hero, hides near the footer.
export function HireBar({ name, role, cta }: { name: string; role: string; cta: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("top");
    const foot = document.querySelector("footer");
    if (!hero || !foot) return;
    let past = false, nearEnd = false;
    const update = () => setShow(past && !nearEnd);
    // past the hero: less than 30% of it is still on screen
    const heroIo = new IntersectionObserver(([e]) => {
      past = e.intersectionRatio < 0.3;
      update();
    }, { threshold: 0.3 });
    const footIo = new IntersectionObserver(([e]) => {
      nearEnd = e.isIntersecting;
      update();
    }, { rootMargin: "0px 0px -40px 0px" });
    heroIo.observe(hero);
    footIo.observe(foot);
    return () => {
      heroIo.disconnect();
      footIo.disconnect();
    };
  }, []);
  return (
    <div className={`bar${show ? " on" : ""}`} aria-hidden={!show}>
      <Orb color="#111" />
      <div><b>{name}</b>{role}</div>
      <a href="#contact" tabIndex={show ? 0 : -1}>{cta}</a>
    </div>
  );
}
