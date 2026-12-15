"use client";
import { useEffect, useRef } from "react";
import type { Scene, SceneSize } from "./hero/scene";
import type { FromWorker, ToWorker } from "./hero/scene.worker";
import { MARK_H, TEXT_H, TEXT_W, ink, labelY, markY, tiles } from "./hero/tiles";

// Draws the tile labels with the page's web fonts. Workers can't see those.
async function drawText() {
  const css = getComputedStyle(document.documentElement);
  const label = `600 40px ${css.getPropertyValue("--font-plex") || "monospace"}`;
  const mark = `400 230px ${css.getPropertyValue("--font-anton") || "Impact, sans-serif"}`;
  await Promise.allSettled([document.fonts.load(label), document.fonts.load(mark)]);
  const c = document.createElement("canvas");
  c.width = TEXT_W;
  c.height = TEXT_H;
  const g = c.getContext("2d")!;
  g.textAlign = "center";
  tiles.forEach((t, i) => {
    g.font = label;
    g.textBaseline = "alphabetic";
    g.fillStyle = ink[t.bg];
    g.fillText(t.label.toUpperCase(), TEXT_W / 2, labelY(i) + 48);
    if (!t.mark) return;
    g.font = mark;
    g.textBaseline = "middle";
    g.fillStyle = t.color;
    g.fillText(t.mark, TEXT_W / 2, markY(t.mark) + MARK_H / 2);
  });
  return createImageBitmap(c);
}

// Resolves to a worker that can run the scene, or null.
function startWorker(signal: AbortSignal) {
  return new Promise<Worker | null>((resolve) => {
    if (!("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return resolve(null);
    let worker: Worker;
    try {
      worker = new Worker(new URL("./hero/scene.worker.ts", import.meta.url), { type: "module" });
    } catch {
      return resolve(null);
    }
    signal.addEventListener("abort", () => worker.terminate());
    const fail = () => {
      worker.terminate();
      resolve(null);
    };
    worker.addEventListener("error", fail, { once: true });
    worker.addEventListener("message", ({ data }: MessageEvent<FromWorker>) => (data.supported ? resolve(worker) : fail()), { once: true });
  });
}

// Floating 3D tech-stack tiles behind the hero. three.js is loaded only on wide screens,
// so phones get a light static background instead. The scene runs in a worker so it never
// blocks scrolling or clicks; browsers without WebGL in workers run it on the page.
// With "reduce motion" on (e.g. Windows animation effects off) the tiles still drift, just slower.
export function HeroScene() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current;
    if (!box || !matchMedia("(min-width: 760px)").matches) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const abort = new AbortController();
    const { signal } = abort;

    const run = async () => {
      const [worker, text] = await Promise.all([startWorker(signal), drawText()]);
      if (signal.aborted) return;
      // Created here, not in JSX: a canvas can be handed to a worker only once.
      const cv = document.createElement("canvas");
      box.append(cv);
      signal.addEventListener("abort", () => cv.remove());
      const size = (): SceneSize => ({ width: box.clientWidth, height: box.clientHeight, dpr: Math.min(2, devicePixelRatio || 1) });

      let scene: Scene;
      if (worker) {
        const post = (m: ToWorker, transfer: Transferable[] = []) => worker.postMessage(m, transfer);
        const canvas = cv.transferControlToOffscreen();
        post({ type: "init", canvas, opts: { ...size(), calm, text } }, [canvas, text]);
        scene = {
          resize: (s) => post({ type: "resize", size: s }),
          pointer: (x, y) => post({ type: "pointer", x, y }),
          setVisible: (on) => post({ type: "visible", on }),
        };
      } else {
        const { createScene } = await import("./hero/scene");
        if (signal.aborted) return;
        const local = createScene(cv, { ...size(), calm, text });
        signal.addEventListener("abort", () => local.dispose());
        scene = local;
      }

      addEventListener("pointermove", (e) => scene.pointer(e.clientX / innerWidth - 0.5, e.clientY / innerHeight - 0.5), { passive: true, signal });
      const ro = new ResizeObserver(() => scene.resize(size()));
      const io = new IntersectionObserver(([e]) => scene.setVisible(e.isIntersecting));
      ro.observe(box);
      io.observe(box);
      signal.addEventListener("abort", () => {
        ro.disconnect();
        io.disconnect();
      });
    };
    run().catch(() => {}); // no WebGL: the fallback gradient stays visible

    return () => abort.abort();
  }, []);

  return (
    <>
      <div className="hero-fallback" aria-hidden="true" />
      <div className="gl" ref={ref} aria-hidden="true" />
    </>
  );
}
