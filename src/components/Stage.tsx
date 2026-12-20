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

// Scroll progress q runs from 1 (stage just entering at the bottom) through 0 (stage centred) to -1 (leaving
// at the top). Between DRIFT_START and DRIFT_END the headline drifts from up at the intro text (the element
// just before the stage) down to the middle of the stage. It sits behind everything: over the intro it is
// clear of the phone and tiles, so it reads big and loud, and as it comes down the phone and tiles slide over it.
const DRIFT_START = 0.9;
const DRIFT_END = 0.1;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

// The browser's view timeline, where it exists (Chrome, Edge, Safari 26+). Not in every TypeScript DOM lib yet.
type ViewTimelineCtor = new (options: { subject: Element; axis?: "block" | "inline" }) => AnimationTimeline;

// Phone, headline and tiles move with scroll position; tiles also bob gently.
// Where the browser has a view timeline, the motion is handed to it as keyframes: it then runs in step with the
// scroll on the compositor, so it doesn't trail the finger on phones. Elsewhere a scroll listener sets the same
// transforms every frame.
export function Stage({ bigWord, scale = 1, scaleMobile = scale, labels }: { bigWord: string; scale?: number; scaleMobile?: number; labels: Labels }) {
  const bodies = tileBodies(labels);
  const fit = { "--fit": scale, "--fit-m": scaleMobile } as CSSProperties;
  const box = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const phone = useRef<HTMLDivElement>(null);
  const big = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const bx = box.current, st = stage.current, ph = phone.current, bg = big.current;
    if (!bx || !st || !ph || !bg) return;
    // With "reduce motion" on (e.g. Windows animation effects off) things still move, just half as far,
    // like the hero tiles.
    const k = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0.5 : 1;

    // How far up the headline starts: from the middle of the stage to the top of the element before it (the intro).
    const measureLift = () => {
      const before = bx.previousElementSibling;
      const startTop = before ? before.getBoundingClientRect().top - st.getBoundingClientRect().top : 0;
      return st.offsetHeight / 2 - bg.offsetHeight / 2 - startTop;
    };

    // Every transform for one scroll position q.
    const frame = (q: number, lift: number) => {
      const p = k * q;
      // How far the headline has come down (0 = up at the intro, 1 = middle of the stage), smoothed at both ends.
      const d0 = clamp01((DRIFT_START - q) / (DRIFT_START - DRIFT_END));
      const d = d0 * d0 * (3 - 2 * d0);
      return {
        phone: `rotate(${14 + p * -22}deg) translateY(${p * 40}px)`,
        big: `translateY(calc(-50% - ${(1 - d) * lift * k}px)) translateX(${p * 6}%)`,
        tiles: tiles.map(({ s }) => `translateY(${p * s * 260}px) rotate(${p * s * 10}deg)`),
      };
    };

    const VT = (window as unknown as { ViewTimeline?: ViewTimelineCtor }).ViewTimeline;
    if (VT) {
      let anims: Animation[] = [];
      let size = "";
      let queued = 0;
      // The view timeline runs from 0 (stage top at the bottom of the screen) to 1 (stage bottom at the top of the
      // screen below the scroll padding that keeps anchors clear of the nav). Sample q along it into keyframes.
      // Rebuilt when sizes change.
      const build = () => {
        queued = 0;
        const vh = document.documentElement.clientHeight;
        const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
        const H = st.offsetHeight;
        const lift = measureLift();
        const key = `${innerWidth}:${vh}:${pad}:${H}:${Math.round(lift)}`;
        if (key === size) return;
        size = key;
        anims.forEach((a) => a.cancel());
        const N = 60;
        const big: Keyframe[] = [], phoneK: Keyframe[] = [], tileK: Keyframe[][] = tiles.map(() => []);
        for (let i = 0; i <= N; i++) {
          const offset = i / N;
          const f = frame(Math.max(-1, Math.min(1, (vh / 2 + H / 2 - offset * (vh - pad + H)) / vh)), lift);
          big.push({ offset, transform: f.big });
          phoneK.push({ offset, transform: f.phone });
          f.tiles.forEach((t, j) => tileK[j].push({ offset, transform: t }));
        }
        const timeline = new VT({ subject: st });
        const opts: KeyframeAnimationOptions = { timeline, fill: "both", duration: "auto" };
        anims = [bg.animate(big, opts), ph.animate(phoneK, opts)];
        tileRefs.current.forEach((t, j) => { if (t) anims.push(t.animate(tileK[j], opts)); });
      };
      const later = () => { if (!queued) queued = requestAnimationFrame(build); };
      // Sizes change on resize, when fonts load (headline and intro height) and when the phone's address bar
      // shows or hides; the key above skips rebuilds that change nothing.
      const ro = new ResizeObserver(later);
      [bx, bg, bx.previousElementSibling].forEach((e) => e && ro.observe(e));
      addEventListener("resize", later);
      return () => {
        ro.disconnect();
        removeEventListener("resize", later);
        cancelAnimationFrame(queued);
        anims.forEach((a) => a.cancel());
      };
    }

    let ticking = false;
    const move = () => {
      ticking = false;
      const r = st.getBoundingClientRect();
      const f = frame(Math.max(-1, Math.min(1, (r.top + r.height / 2 - innerHeight / 2) / innerHeight)), measureLift());
      ph.style.transform = f.phone;
      bg.style.transform = f.big;
      tileRefs.current.forEach((t, i) => { if (t) t.style.transform = f.tiles[i]; });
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
    io.observe(st);
    return () => {
      io.disconnect();
      removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="stage-box" ref={box}>
      <div className="big" ref={big} style={fit}>{bigWord}</div>
      <div className="stage" ref={stage}>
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
      </div>
    </div>
  );
}
