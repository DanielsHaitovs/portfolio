"use client";
import { useEffect, useRef, useState } from "react";
import { logoPaths } from "./logoPaths";

// Floating 3D tech-stack tiles behind the hero. three.js is loaded only on wide screens,
// so phones get a light static background instead. With "reduce motion" on
// (e.g. Windows animation effects off) the tiles still drift, just slower.
export function HeroScene() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [enabled, setEnabled] = useState(false);
  const calmRef = useRef(false);

  useEffect(() => {
    const wide = matchMedia("(min-width: 760px)").matches;
    calmRef.current = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!wide) return;
    // Start the 3D scene on the first interaction (or after a few seconds), so
    // loading three.js never competes with the first paint and hydration.
    const events = ["pointermove", "pointerdown", "scroll", "keydown", "touchstart"] as const;
    let timer = 0;
    const start = () => {
      events.forEach((e) => removeEventListener(e, start));
      clearTimeout(timer);
      setEnabled(true);
    };
    events.forEach((e) => addEventListener(e, start, { passive: true, once: true }));
    timer = window.setTimeout(start, 6000);
    return () => {
      events.forEach((e) => removeEventListener(e, start));
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (!enabled || !ref.current) return;
    const cv = ref.current;
    const speed = calmRef.current ? 0.3 : 1; // slower, no bobbing, with reduced motion
    let disposed = false;
    let cleanup = () => {};

    // Yield to the browser between heavy steps so no single task blocks input.
    const breathe = () => new Promise<void>((r) => setTimeout(r, 0));

    (async () => {
      const T = await import("three");
      await breathe();
      if (disposed) return;
      let ren: InstanceType<typeof T.WebGLRenderer>;
      try {
        ren = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
      } catch {
        return; // no WebGL: the fallback gradient stays visible
      }
      ren.setPixelRatio(Math.min(2, devicePixelRatio || 1));
      ren.outputColorSpace = T.SRGBColorSpace;
      const scene = new T.Scene();
      const cam = new T.PerspectiveCamera(32, 1, 0.1, 100);
      cam.position.set(0, 0, 16);
      const PI = Math.PI;
      scene.add(new T.AmbientLight(0xffffff, 0.28 * PI));
      const key = new T.DirectionalLight(0xfff1e6, 1.5 * PI);
      key.position.set(-6, 8, 10);
      scene.add(key);
      const rim = new T.DirectionalLight(0xff8a50, 0.9 * PI);
      rim.position.set(8, -4, -6);
      scene.add(rim);
      const fill = new T.PointLight(0xffffff, 0.6 * PI, 40, 0);
      fill.position.set(0, 0, 12);
      scene.add(fill);

      const rnd = (a: number, b: number) => a + Math.random() * (b - a);
      type Draw = (g: CanvasRenderingContext2D) => void;
      const mkTex = (draw: Draw) => {
        const c = document.createElement("canvas");
        c.width = c.height = 512;
        draw(c.getContext("2d")!);
        const t = new T.CanvasTexture(c);
        t.colorSpace = T.SRGBColorSpace;
        t.wrapS = t.wrapT = T.RepeatWrapping;
        t.anisotropy = 4;
        return t;
      };
      const terrazzo = (base: string, chips: string[]): Draw => (g) => {
        g.fillStyle = base;
        g.fillRect(0, 0, 512, 512);
        for (let i = 0; i < 5200; i++) {
          g.fillStyle = `rgba(255,255,255,${rnd(0, 0.07)})`;
          g.fillRect(rnd(0, 512), rnd(0, 512), 1.5, 1.5);
        }
        for (let i = 0; i < 260; i++) {
          g.fillStyle = chips[i % chips.length];
          g.beginPath();
          const x = rnd(0, 512), y = rnd(0, 512), s = rnd(2, i < 30 ? 20 : 8), n = 5 + Math.floor(rnd(0, 4));
          for (let k = 0; k < n; k++) {
            const a = (k / n) * 6.283, rr = s * rnd(0.5, 1.1);
            if (k) g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
            else g.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
          }
          g.fill();
        }
      };
      const marble: Draw = (g) => {
        const gr = g.createLinearGradient(0, 0, 512, 512);
        gr.addColorStop(0, "#2a1a12");
        gr.addColorStop(0.5, "#6b4430");
        gr.addColorStop(1, "#1c120d");
        g.fillStyle = gr;
        g.fillRect(0, 0, 512, 512);
        g.globalAlpha = 0.35;
        for (let i = 0; i < 26; i++) {
          g.strokeStyle = i % 3 ? "#e9d6c4" : "#120a06";
          g.lineWidth = rnd(0.6, 3);
          g.beginPath();
          let x = rnd(-50, 560), y = -10;
          g.moveTo(x, y);
          while (y < 530) {
            x += rnd(-18, 18);
            y += rnd(10, 26);
            g.lineTo(x, y);
          }
          g.stroke();
        }
        g.globalAlpha = 1;
      };
      const cssFont = (v: string, f: string) => getComputedStyle(document.documentElement).getPropertyValue(v) || f;
      const mono = cssFont("--font-plex", "monospace");
      const anton = cssFont("--font-anton", "Impact, sans-serif");

      // One tile per technology. Backgrounds reuse the site's terrazzo/marble look.
      type Bg = "dark" | "cream" | "orange" | "marble";
      const bgs: Record<Bg, { draw: Draw; side: string; ink: string }> = {
        dark: { draw: terrazzo("#141414", ["#d9d9d4", "#8f8f8a", "#5e5e5a", "#efefea"]), side: "#111111", ink: "#ecebe4" },
        cream: { draw: terrazzo("#e4e2da", ["#121212", "#8f8f8a", "#ff5a1f", "#b9b7ae"]), side: "#cfcdc4", ink: "#121212" },
        orange: { draw: terrazzo("#ff5a1f", ["#140600", "#ffd2bd", "#b33a0c"]), side: "#c9400f", ink: "#140600" },
        marble: { draw: marble, side: "#3a2418", ink: "#f3e6da" },
      };
      const tiles: { label: string; logo?: keyof typeof logoPaths; mark?: string; color: string; bg: Bg }[] = [
        { label: "Magento 2", mark: "M2", color: "#140600", bg: "orange" },
        { label: "Next.js", logo: "next", color: "#ffffff", bg: "dark" },
        { label: "NestJS", logo: "nest", color: "#E0234E", bg: "cream" },
        { label: "PostgreSQL", logo: "postgres", color: "#ffffff", bg: "marble" },
        { label: "React", logo: "react", color: "#61DAFB", bg: "dark" },
        { label: "Redis", logo: "redis", color: "#FF4438", bg: "cream" },
        { label: "WordPress", logo: "wordpress", color: "#f3e6da", bg: "marble" },
        { label: "Laravel", logo: "laravel", color: "#FF2D20", bg: "dark" },
      ];
      const face = (t: (typeof tiles)[number]): Draw => (g) => {
        const bg = bgs[t.bg];
        bg.draw(g);
        g.fillStyle = t.color;
        if (t.logo) {
          g.save();
          g.translate(256, 215);
          g.scale(200 / 24, 200 / 24);
          g.translate(-12, -12);
          g.fill(new Path2D(logoPaths[t.logo]));
          g.restore();
        } else if (t.mark) {
          g.font = `400 230px ${anton}`;
          g.textAlign = "center";
          g.textBaseline = "middle";
          g.fillText(t.mark, 256, 225);
        }
        g.fillStyle = bg.ink;
        g.font = `600 40px ${mono}`;
        g.textAlign = "center";
        g.textBaseline = "alphabetic";
        g.fillText(t.label.toUpperCase(), 256, 440);
      };
      const faces = tiles.map(face);
      const texs: InstanceType<typeof T.CanvasTexture>[] = [];
      for (const f of faces) {
        texs.push(mkTex(f));
        await breathe();
        if (disposed) return;
      }

      const shape = (w: number, h: number, r: number) => {
        const s = new T.Shape();
        s.moveTo(-w / 2 + r, -h / 2);
        s.lineTo(w / 2 - r, -h / 2);
        s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
        s.lineTo(w / 2, h / 2 - r);
        s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
        s.lineTo(-w / 2 + r, h / 2);
        s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
        s.lineTo(-w / 2, -h / 2 + r);
        s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
        return s;
      };
      // Positions: first four stay visible on narrow (portrait) windows.
      // Tiles sit around the headline, not behind it. First four stay visible on narrow windows.
      const layout: { size: number; d: number; p: [number, number, number] }[] = [
        { size: 2.1, d: 0.5, p: [-6.0, 2.2, -1] },
        { size: 2.1, d: 0.5, p: [-5.6, -1.9, 0] },
        { size: 2.1, d: 0.5, p: [5.9, 2.1, -1] },
        { size: 2.0, d: 0.5, p: [5.7, -1.9, 0] },
        { size: 1.6, d: 0.45, p: [-1.8, 3.6, -4] },
        { size: 1.5, d: 0.45, p: [2.4, -3.3, -4] },
        { size: 1.7, d: 0.45, p: [-8.3, 0.1, -5] },
        { size: 1.7, d: 0.45, p: [8.3, 0.2, -5] },
      ];
      type Obj = { mesh: InstanceType<typeof T.Mesh>; baseY: number; rot: [number, number, number]; amp: [number, number, number]; f: number; ph: number };
      const objs: Obj[] = [];
      const disposables: { dispose(): void }[] = [...texs];
      for (const [i, t] of tiles.entries()) {
        await breathe();
        if (disposed) return;
        const { size: w, d, p } = layout[i];
        const geo = new T.ExtrudeGeometry(shape(w, w, w * 0.22), {
          depth: d, bevelEnabled: true, bevelThickness: 0.12, bevelSize: 0.12, bevelSegments: 5, curveSegments: 14,
        });
        geo.center();
        const tx = texs[i];
        tx.repeat.set(1 / w, 1 / w);
        tx.offset.set(0.5, 0.5);
        const faceMat = new T.MeshStandardMaterial({ map: tx, roughness: 0.5, metalness: 0.05 });
        const side = new T.MeshStandardMaterial({ color: new T.Color(bgs[t.bg].side), roughness: 0.5, metalness: 0.1 });
        disposables.push(geo, faceMat, side);
        const m = new T.Mesh(geo, [faceMat, side]);
        m.position.set(p[0], p[1], p[2]);
        // Tiles sway around facing the camera instead of spinning, so logos stay readable.
        const rot: [number, number, number] = [rnd(-0.25, 0.25), rnd(-0.35, 0.35), rnd(-0.2, 0.2)];
        m.rotation.set(...rot);
        scene.add(m);
        objs.push({ mesh: m, baseY: p[1], rot, amp: [rnd(0.2, 0.35), rnd(0.35, 0.6), rnd(0.05, 0.15)], f: rnd(0.7, 1.3), ph: rnd(0, 6.28) });
      }

      let mx = 0, my = 0, on = true, raf = 0;
      const onMove = (e: PointerEvent) => {
        mx = e.clientX / innerWidth - 0.5;
        my = e.clientY / innerHeight - 0.5;
      };
      addEventListener("pointermove", onMove, { passive: true });
      const size = () => {
        const w = cv.clientWidth, h = cv.clientHeight;
        ren.setSize(w, h, false);
        cam.aspect = w / h;
        const narrow = w / h < 1;
        cam.position.z = narrow ? 24 : 16;
        cam.updateProjectionMatrix();
        objs.forEach((o, i) => (o.mesh.visible = !(narrow && i > 3)));
      };
      const ro = new ResizeObserver(size);
      ro.observe(cv);
      size();
      const loop = (t: number) => {
        const k = t * 0.0005 * speed;
        for (const o of objs) {
          const w = k * o.f + o.ph;
          o.mesh.rotation.set(o.rot[0] + Math.sin(w) * o.amp[0], o.rot[1] + Math.sin(w * 0.8 + 1) * o.amp[1], o.rot[2] + Math.sin(w * 0.6 + 2) * o.amp[2]);
          if (speed === 1) o.mesh.position.y = o.baseY + Math.sin(t * 0.0006 + o.ph) * 0.25;
        }
        cam.position.x += (mx * 1.6 - cam.position.x) * 0.04;
        cam.position.y += (-my * 1.0 - cam.position.y) * 0.04;
        cam.lookAt(0, 0, 0);
        ren.render(scene, cam);
        if (on) raf = requestAnimationFrame(loop);
      };
      const io = new IntersectionObserver((e) => {
        const v = e[0].isIntersecting;
        if (v && !on) {
          on = true;
          raf = requestAnimationFrame(loop);
        } else if (!v) on = false;
      });
      io.observe(cv);
      document.fonts?.ready.then(() => {
        if (disposed) return;
        // redraw labels once the web fonts are loaded
        texs.forEach((t, i) => {
          faces[i]((t.image as HTMLCanvasElement).getContext("2d")!);
          t.needsUpdate = true;
        });
      });
      raf = requestAnimationFrame(loop);
      cv.style.opacity = "1"; // fade in over the gradient

      cleanup = () => {
        cancelAnimationFrame(raf);
        removeEventListener("pointermove", onMove);
        ro.disconnect();
        io.disconnect();
        disposables.forEach((d) => d.dispose());
        ren.dispose();
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, [enabled]);

  return (
    <>
      <div className="hero-fallback" aria-hidden="true" />
      {enabled && <canvas id="gl" ref={ref} aria-hidden="true" />}
    </>
  );
}
