"use client";
import { useEffect, useRef, type CSSProperties } from "react";
import type { Copy } from "@/content/copy/types";
import { PayLogos } from "./PayLogos";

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
  <><b>Checkout.ts</b><div className="code"><em>await</em> payments{"\n"}  .intents{"\n"}  .confirm(id){"\n"}<em>await</em> queue{"\n"}  .add(&apos;order.paid&apos;)</div></>,
  <><b>{t.methods}</b>Apple Pay ✓<br />Google Pay ✓<br />PayPal ✓<br />Visa · Mastercard ✓</>,
  <><b>ERP sync</b>{t.stock}<br />Farfetch · Koongo<Bars h={[40, 70, 55, 90, 65]} /></>,
  <><b>k6 stress test</b>{t.underLoad}<Bars h={[85, 62, 48, 36, 30, 27]} /></>,
  <><b>Inbox pattern</b>callback ← received<br />dedupe ✓<br />process ✓<br />ack ✓</>,
  <><b>DHL label</b>EU → UK<br />{t.order} 4812<div className="bc"></div></>,
];

// Small product pictures for the cart lines on the phone.
function Shirt() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <path d="M38 12 44 9Q50 15 56 9L62 12 83 23 77 45 69 41V90H31V41L23 45 17 23Z" fill="var(--or)" />
      <path d="M44 9 50 20 56 9M50 20V90M35 48H45V56H35ZM55 48H65V56H55Z" fill="none" stroke="#140600" strokeOpacity=".45" strokeWidth="2" />
    </svg>
  );
}

function Tote() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <path d="M36 38V28Q36 14 50 14T64 28V38" fill="none" stroke="#d6d4cc" strokeWidth="5" />
      <path d="M22 36H78L74 90H26Z" fill="#d6d4cc" />
      <path d="M38 58H62" stroke="#140600" strokeOpacity=".35" strokeWidth="3" />
    </svg>
  );
}

function Bars({ h }: { h: number[] }) {
  return <div className="bars">{h.map((v, i) => <span key={i} style={{ height: `${v}%` }} />)}</div>;
}

// Where the headline hands over from "in front" to "behind": progress runs from 1 (stage just entering
// at the bottom) through 0 (stage centred) to -1 (leaving at the top). Above FRONT_UNTIL the headline
// sits fully in front of the phone and tiles; by BEHIND_FROM it has sunk fully behind them.
const FRONT_UNTIL = 0.08;
const BEHIND_FROM = -0.28;

// Phone, headline and tiles move with scroll position; tiles also bob gently.
// The headline is drawn twice: once behind the phone and tiles, once in front. The front copy fades
// out as the stage scrolls past the middle of the screen, so the words read first and then sink behind.
export function Stage({ bigWord, scale = 1, scaleMobile = scale, labels }: { bigWord: string; scale?: number; scaleMobile?: number; labels: Labels }) {
  const bodies = tileBodies(labels);
  const fit = { "--fit": scale, "--fit-m": scaleMobile } as CSSProperties;
  const stage = useRef<HTMLDivElement>(null);
  const phone = useRef<HTMLDivElement>(null);
  const big = useRef<HTMLDivElement>(null);
  const front = useRef<HTMLDivElement>(null);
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
      if (!st || !phone.current || !big.current || !front.current) return;
      const r = st.getBoundingClientRect();
      const q = Math.max(-1, Math.min(1, (r.top + r.height / 2 - innerHeight / 2) / innerHeight));
      const p = k * q;
      phone.current.style.transform = `rotate(${14 + p * -22}deg) translateY(${p * 40}px)`;
      const word = `translateY(-50%) translateX(${p * 6}%)`;
      big.current.style.transform = word;
      front.current.style.transform = word;
      // The hand-over follows the real scroll position (q), so it happens at the same spot with reduced motion;
      // it is only a fade, which reduced motion allows.
      front.current.style.opacity = String(Math.max(0, Math.min(1, (q - BEHIND_FROM) / (FRONT_UNTIL - BEHIND_FROM))));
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
      <div className="big" ref={big} style={fit}>{bigWord}</div>
      <div className="phone" ref={phone} role="img" aria-label={labels.label}>
        <div className="scr">
          <div className="tt"><span>{labels.checkout}</span><span>{labels.items}</span></div>
          <div className="ci">
            <div className="th"><Shirt /></div>
            <div><b>{labels.item1}</b><small>M · 1×</small></div>
            <span>€59.90</span>
          </div>
          <div className="ci">
            <div className="th"><Tote /></div>
            <div><b>{labels.item2}</b><small>1×</small></div>
            <span>€25.00</span>
          </div>
          <div className="sum"><span>{labels.total}</span><div className="amt">€84.90</div></div>
          <div className="pms">
            <div className="pm on"><span>Apple Pay</span><PayLogos names={["applePay"]} /><i></i></div>
            <div className="pm"><span>Google Pay</span><PayLogos names={["googlePay"]} /><i></i></div>
            <div className="pm"><span>PayPal</span><PayLogos names={["payPal"]} /><i></i></div>
            <div className="pm"><span>{labels.card}</span><PayLogos names={["visa", "mastercard"]} /><i></i></div>
          </div>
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
      <div className="big front" ref={front} aria-hidden="true" style={fit}>{bigWord}</div>
    </div>
  );
}
