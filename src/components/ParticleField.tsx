"use client";
import { useEffect, useRef } from "react";

// Drifting particles behind the contact/FAQ section. Pauses when off screen.
export function ParticleField() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const pf = ref.current;
    if (!pf) return;
    const px = pf.getContext("2d");
    if (!px) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = matchMedia("(max-width: 760px)").matches;
    type P = { x: number; y: number; r: number; a: number };
    let pts: P[] = [], on = false, pw = 0, ph = 0, raf = 0;
    const size = () => {
      const d = Math.min(2, devicePixelRatio || 1);
      pw = pf.clientWidth;
      ph = pf.clientHeight;
      pf.width = pw * d;
      pf.height = ph * d;
      px.setTransform(d, 0, 0, d, 0, 0);
      pts = Array.from({ length: Math.round((pw * ph) / (small ? 3200 : 1400)) }, () => ({
        x: Math.random() * pw, y: Math.random() * ph, r: Math.random() * 1.8 + 0.3, a: Math.random() * 0.5 + 0.1,
      }));
    };
    const draw = (t: number) => {
      px.clearRect(0, 0, pw, ph);
      for (const p of pts) {
        if (!calm) {
          const ang = Math.sin(p.x * 0.004 + t * 0.0002) * 2 + Math.cos(p.y * 0.005 - t * 0.00015) * 2;
          p.x += Math.cos(ang) * 0.35;
          p.y += Math.sin(ang) * 0.35;
          if (p.x < 0) p.x = pw;
          if (p.x > pw) p.x = 0;
          if (p.y < 0) p.y = ph;
          if (p.y > ph) p.y = 0;
        }
        px.fillStyle = `rgba(225,225,220,${p.a})`;
        px.beginPath();
        px.arc(p.x, p.y, p.r, 0, 6.283);
        px.fill();
      }
      if (on && !calm) raf = requestAnimationFrame(draw);
    };
    // Nothing is measured or drawn until the section gets close to the screen.
    let started = false;
    const ro = new ResizeObserver(() => {
      size();
      if (calm) draw(0);
    });
    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (!on) return;
      if (!started) {
        started = true;
        size();
        ro.observe(pf);
      }
      raf = requestAnimationFrame(draw);
    }, { rootMargin: "200px 0px" });
    io.observe(pf);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, []);
  return <canvas id="pf" ref={ref} aria-hidden="true" />;
}
