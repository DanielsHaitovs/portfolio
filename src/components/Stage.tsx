"use client";
import { Fragment, useEffect, useRef, type CSSProperties } from "react";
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

// Scroll position p is where the stage's centre is on the screen, in screen heights from the middle: 1 is a full
// screen below it (the stage is about to enter), 0 is centred, -1 is a full screen above.
//
// The headline sits behind everything. Between DRIFT_START and DRIFT_END it drifts from up at the intro text (the
// element just before the stage), clear of the phone and tiles, down to the middle of the stage, where they cover it.
// Its words land one at a time while it is still in the clear: each appears START_SCALE times its size in the middle of
// the headline and shrinks into its own place.
const DRIFT_START = 0.9;
const DRIFT_END = 0.1;
const START_SCALE = 3.6;
// The next word starts when the one before it has gone this share of its way.
const STAGGER = 0.65;

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
// How far the headline has come down (0 = up at the intro, 1 = middle of the stage), smoothed at both ends.
const drift = (p: number) => {
  const t = clamp01((DRIFT_START - p) / (DRIFT_START - DRIFT_END));
  return t * t * (3 - 2 * t);
};
// How far scrolling has moved a tile of strength s from its own place.
const tileShift = (p: number, s: number) => p * s * 260;
// Fast at first, runs slightly past 1, then settles on it: this is what makes a word land with a punch.
const land = (t: number) => 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2;

// The browser's view timeline, where it exists (Chrome, Edge, Safari 26+). Not in every TypeScript DOM lib yet.
type ViewTimelineCtor = new (options: { subject: Element; axis?: "block" | "inline" }) => AnimationTimeline;

// Phone, headline and tiles move with scroll position; tiles also bob gently.
// Where the browser has a view timeline, the motion is handed to it as keyframes: it then runs in step with the
// scroll on the compositor, so it doesn't trail the finger on phones. Elsewhere a scroll listener sets the same
// transforms every frame.
// The scroll motion is deliberately the same with "reduce motion" on (e.g. Windows animation effects off): it only
// moves while the visitor scrolls, and a halved version left the headline's drift barely visible to them.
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

    // The headline is on screen before the stage is, so the motion follows the whole section.
    const section = bx.parentElement ?? bx;
    const words = [...bg.children] as HTMLElement[];

    // Sizes that the motion depends on, in whole pixels so that they compare equal at any scroll position. They change
    // with the screen, the language and once fonts load.
    const topIn = (el: Element, parent: Element) => Math.round(el.getBoundingClientRect().top - parent.getBoundingClientRect().top);
    const measure = () => {
      const vh = document.documentElement.clientHeight;
      const H = st.offsetHeight, h = bg.offsetHeight;
      // Top of the element before the stage (the intro), measured from the top of the stage: the headline starts there.
      const before = bx.previousElementSibling;
      const introTop = before ? topIn(before, st) : 0;
      const lift = H / 2 - h / 2 - introTop;
      // The first word starts as the headline's place comes into view at the bottom of the screen. The last one has
      // landed when the headline reaches the highest tile, so the whole phrase is seen before anything covers it.
      const from = 0.5 + (H / 2 - introTop - h / 4) / vh;
      const clear = (p: number) => H / 2 + h / 2 - (1 - drift(p)) * lift < (H * tiles[0].y) / 100 + tileShift(p, tiles[0].s);
      let to = DRIFT_START;
      while (to > DRIFT_END && clear(to)) to -= 0.01;
      to = Math.min(to, from - 0.2); // very tall screens
      const step = (from - to) / (1 + STAGGER * (words.length - 1));
      return {
        vh, H, lift,
        words: words.map((w, i) => ({
          from: from - i * step * STAGGER,
          to: from - i * step * STAGGER - step,
          // From the word's own place to the middle of the headline.
          x: bg.offsetWidth / 2 - w.offsetLeft - w.offsetWidth / 2,
          y: h / 2 - w.offsetTop - w.offsetHeight / 2,
          // Long words start smaller, so they are still readable on a narrow screen.
          grow: Math.min(START_SCALE, Math.max(1.6, (innerWidth * 1.6) / w.offsetWidth)) - 1,
        })),
      };
    };
    type Sizes = ReturnType<typeof measure>;

    // The styles for one scroll position.
    const phoneAt = (p: number) => ({ transform: `rotate(${14 + p * -22}deg) translateY(${p * 40}px)` });
    const tileAt = (p: number, s: number) => ({ transform: `translateY(${tileShift(p, s)}px) rotate(${p * s * 10}deg)` });
    const bigAt = (p: number, { lift }: Sizes) => ({ transform: `translateY(calc(-50% - ${(1 - drift(p)) * lift}px)) translateX(${p * 6}%)` });
    const wordAt = (p: number, { from, to, x, y, grow }: Sizes["words"][number]) => {
      const t = clamp01((from - p) / (from - to));
      const left = 1 - land(t);
      return { transform: `translate(${x * left}px, ${y * left}px) scale(${1 + grow * left})`, opacity: clamp01(t * 7) };
    };

    const VT = (window as unknown as { ViewTimeline?: ViewTimelineCtor }).ViewTimeline;
    if (VT) {
      let anims: Animation[] = [];
      let size = "";
      let queued = 0;
      // The timeline runs from 0 (section top at the bottom of the screen) to 1 (section bottom at the top of the
      // screen, below the scroll padding that keeps anchors clear of the nav). Rebuilt when sizes change.
      const build = () => {
        queued = 0;
        const m = measure();
        const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
        const above = topIn(st, section);
        const length = m.vh - pad + section.offsetHeight;
        const key = JSON.stringify([m, innerWidth, above, length]);
        if (key === size) return;
        size = key;
        anims.forEach((a) => a.cancel());
        const timeline = new VT({ subject: section });
        const opts: KeyframeAnimationOptions = { timeline, fill: "both", duration: "auto" };
        const offsetOf = (p: number) => clamp01((m.vh / 2 + m.H / 2 + above - p * m.vh) / length);
        const positionOf = (offset: number) => (m.vh / 2 + m.H / 2 + above - offset * length) / m.vh;
        // Hands an element its styles between two scroll positions, sampled in n steps and held before and after.
        const play = (el: HTMLElement, from: number, to: number, n: number, at: (p: number) => Keyframe) => {
          const a = offsetOf(from), b = offsetOf(to);
          const keys: Keyframe[] = Array.from({ length: n + 1 }, (_, i) => {
            const offset = a + ((b - a) * i) / n;
            return { ...at(positionOf(offset)), offset };
          });
          return el.animate([{ ...keys[0], offset: 0 }, ...keys, { ...keys[n], offset: 1 }], opts);
        };
        anims = [
          play(bg, 1, -1, 60, (p) => bigAt(p, m)),
          play(ph, 1, -1, 60, phoneAt),
          ...words.map((w, i) => play(w, m.words[i].from, m.words[i].to, 28, (p) => wordAt(p, m.words[i]))),
        ];
        tileRefs.current.forEach((t, i) => { if (t) anims.push(play(t, 1, -1, 60, (p) => tileAt(p, tiles[i].s))); });
      };
      const later = () => { if (!queued) queued = requestAnimationFrame(build); };
      // Sizes change on resize, when fonts load (headline and intro height) and when the phone's address bar
      // shows or hides; the key above skips rebuilds that change nothing.
      const ro = new ResizeObserver(later);
      [section, bg, bx.previousElementSibling, ...words].forEach((e) => e && ro.observe(e));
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
      const m = measure();
      const r = st.getBoundingClientRect();
      const raw = (r.top + r.height / 2 - m.vh / 2) / m.vh;
      const p = Math.max(-1, Math.min(1, raw));
      Object.assign(ph.style, phoneAt(p));
      Object.assign(bg.style, bigAt(p, m));
      words.forEach((w, i) => Object.assign(w.style, wordAt(raw, m.words[i])));
      tileRefs.current.forEach((t, i) => { if (t) Object.assign(t.style, tileAt(p, tiles[i].s)); });
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(move);
      }
    };
    // Only follow the scroll while the section is on screen or about to be.
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        move();
        addEventListener("scroll", onScroll, { passive: true });
      } else removeEventListener("scroll", onScroll);
    }, { rootMargin: "50% 0px" });
    io.observe(section);
    return () => {
      io.disconnect();
      removeEventListener("scroll", onScroll);
    };
  }, [bigWord]);

  return (
    <div className="stage-box" ref={box}>
      {/* Screen readers get the phrase in one piece instead of word by word. */}
      <p className="sr-only">{bigWord}</p>
      <div className="big" ref={big} style={fit} aria-hidden="true">
        {bigWord.split(" ").map((w, i) => <Fragment key={i}>{i > 0 && " "}<span>{w}</span></Fragment>)}
      </div>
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
