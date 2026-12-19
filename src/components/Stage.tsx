"use client";
import { useEffect, useRef, type CSSProperties } from "react";
import type { Copy } from "@/content/copy/types";

type Labels = Copy["stage"];

// Floating tiles around the phone: position, scroll strength and float delay.
const tiles = [
  { cls: "k", x: 7, y: 20, s: -0.25, delay: -1 },
  { cls: "o2 hm", x: 15, y: 47, s: 0.2, delay: -3 },
  { cls: "l", x: 3, y: 58, s: 0.35, delay: -5 },
  { cls: "s", x: 76, y: 18, s: 0.3, delay: -2 },
  { cls: "k hm", x: 86, y: 44, s: -0.2, delay: -4 },
  { cls: "l", x: 80, y: 62, s: -0.35, delay: -6 },
];

// Tile contents, in the same order. Tech names stay in English; short labels come from the copy.
const tileBodies = (t: Labels) => [
  <><b>Checkout.ts</b><div className="code"><em>await</em> stripe{"\n"}  .paymentIntents{"\n"}  .confirm(id){"\n"}<em>await</em> queue{"\n"}  .add(&apos;order.paid&apos;)</div></>,
  <><b>{t.localMethods}</b>iDEAL ✓<br />BLIK ✓<br />Bancontact ✓<br />Przelewy24 ✓</>,
  <><b>ERP sync</b>{t.stock}<br />Farfetch · Koongo<Bars h={[40, 70, 55, 90, 65]} /></>,
  <><b>k6 stress test</b>{t.underLoad}<Bars h={[85, 62, 48, 36, 30, 27]} /></>,
  <><b>Inbox pattern</b>callback ← received<br />dedupe ✓<br />process ✓<br />ack ✓</>,
  <><b>DHL label</b>EU → UK<br />{t.order} 4812<div className="bc"></div></>,
];

function Bars({ h }: { h: number[] }) {
  return <div className="bars">{h.map((v, i) => <span key={i} style={{ height: `${v}%` }} />)}</div>;
}

// Phone, headline and tiles move with scroll position; tiles also bob gently.
export function Stage({ bigWord, scale = 1, labels }: { bigWord: string; scale?: number; labels: Labels }) {
  const bodies = tileBodies(labels);
  const stage = useRef<HTMLDivElement>(null);
  const phone = useRef<HTMLDivElement>(null);
  const big = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    // With "reduce motion" on (e.g. Windows animation effects off) things still move, just half as far,
    // like the hero tiles.
    const k = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0.5 : 1;
    let ticking = false;
    const move = () => {
      ticking = false;
      const st = stage.current;
      if (!st || !phone.current || !big.current) return;
      const r = st.getBoundingClientRect();
      const p = k * Math.max(-1, Math.min(1, (r.top + r.height / 2 - innerHeight / 2) / innerHeight));
      phone.current.style.transform = `rotate(${14 + p * -22}deg) translateY(${p * 40}px)`;
      big.current.style.transform = `translateY(-50%) translateX(${p * 6}%)`;
      tileRefs.current.forEach((t, i) => {
        if (!t) return;
        const s = tiles[i].s;
        t.style.transform = `translateY(${p * s * 260}px) rotate(${p * s * 10}deg)`;
      });
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(move);
      }
    };
    // Only follow the scroll while the stage is on screen or about to be.
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        move();
        addEventListener("scroll", onScroll, { passive: true });
      } else removeEventListener("scroll", onScroll);
    }, { rootMargin: "50% 0px" });
    io.observe(el);
    return () => {
      io.disconnect();
      removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="stage" ref={stage}>
      <div className="big" ref={big} style={{ "--fit": scale } as CSSProperties}>{bigWord}</div>
      <div className="phone" ref={phone} role="img" aria-label={labels.label}>
        <div className="scr">
          <div className="tt"><span>{labels.checkout}</span><span>{labels.items}</span></div>
          <div className="amt">€84.90</div>
          <div className="pm on"><span>iDEAL</span><i></i></div>
          <div className="pm"><span>BLIK</span><i></i></div>
          <div className="pm"><span>Bancontact</span><i></i></div>
          <div className="pm"><span>{labels.card}</span><i></i></div>
          <div className="ok">● {labels.synced}</div>
          <div className="pay">{labels.pay} €84.90</div>
        </div>
      </div>
      {tiles.map((t, i) => (
        <div
          key={i}
          ref={(el) => { tileRefs.current[i] = el; }}
          className={`tile ${t.cls}`}
          style={{ left: `${t.x}%`, top: `${t.y}%`, animationDelay: `${t.delay}s` }}
        >
          <div className="in">{bodies[i]}</div>
        </div>
      ))}
    </div>
  );
}
