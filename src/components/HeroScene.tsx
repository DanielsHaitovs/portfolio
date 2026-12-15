"use client";
import { useEffect, useRef, useState } from "react";

// Floating 3D tiles behind the hero. three.js is loaded only on wide screens,
// so phones get a light static background instead. With "reduce motion" on
// (e.g. Windows animation effects off) the tiles still drift, just slower.
export function HeroScene() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [enabled, setEnabled] = useState(false);
  const calmRef = useRef(false);

  useEffect(() => {
    const wide = matchMedia("(min-width: 760px)").matches;
    calmRef.current = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- decided once on the client
    setEnabled(wide);
  }, []);

  useEffect(() => {
    if (!enabled || !ref.current) return;
    const cv = ref.current;
    const speed = calmRef.current ? 0.3 : 1; // slower, no bobbing, with reduced motion
    let disposed = false;
    let cleanup = () => {};

    import("three").then((T) => {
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
      const mono = getComputedStyle(document.documentElement).getPropertyValue("--font-plex") || "monospace";
      const screen: Draw = (g) => {
        g.fillStyle = "#0d0d0d";
        g.fillRect(0, 0, 512, 512);
        g.fillStyle = "#ff5a1f";
        g.font = `600 30px ${mono}`;
        g.fillText("PAID", 150, 190);
        g.fillStyle = "#ffffff";
        g.font = `500 74px ${mono}`;
        g.fillText("€84.90", 120, 290);
        g.fillStyle = "#9be3b5";
        g.font = `500 24px ${mono}`;
        g.fillText("● ORDER 4812 SYNCED", 120, 350);
      };
      const texs = [
        mkTex(terrazzo("#141414", ["#d9d9d4", "#8f8f8a", "#5e5e5a", "#efefea"])),
        mkTex(marble),
        mkTex(screen),
        mkTex(terrazzo("#3b2416", ["#e8d3c0", "#120a06", "#b98a69"])),
        mkTex(terrazzo("#0e0e0e", ["#ff5a1f", "#e9e9e4", "#555"])),
      ];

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
      const specs = [
        { w: 2.6, h: 2.6, d: 0.55, tex: 0, side: "#111111", p: [-6.6, 1.6, -2] },
        { w: 2.2, h: 3.0, d: 0.7, tex: 1, side: "#3a2418", p: [-3.4, -0.9, 0] },
        { w: 3.2, h: 2.4, d: 0.5, tex: 2, side: "#151515", p: [3.6, 0.5, -1], scr: true },
        { w: 2.0, h: 2.0, d: 0.5, tex: 3, side: "#4a2d1b", p: [7.0, -1.4, -1.5] },
        { w: 1.6, h: 1.6, d: 0.45, tex: 4, side: "#0e0e0e", p: [0.4, 2.9, -4] },
        { w: 1.4, h: 1.4, d: 0.4, tex: 0, side: "#111", p: [-0.8, -3.1, -3.5] },
      ];
      type Obj = { mesh: InstanceType<typeof T.Mesh>; baseY: number; spin: [number, number, number]; ph: number };
      const objs: Obj[] = [];
      const disposables: { dispose(): void }[] = [...texs];
      const scrTex: InstanceType<typeof T.CanvasTexture>[] = [];
      for (const s of specs) {
        const geo = new T.ExtrudeGeometry(shape(s.w, s.h, Math.min(s.w, s.h) * 0.22), {
          depth: s.d, bevelEnabled: true, bevelThickness: 0.12, bevelSize: 0.12, bevelSegments: 5, curveSegments: 14,
        });
        geo.center();
        const tx = texs[s.tex].clone();
        tx.needsUpdate = true;
        if (s.scr) scrTex.push(tx);
        tx.repeat.set(1 / s.w, 1 / s.h);
        tx.offset.set(0.5, 0.5);
        const face = new T.MeshStandardMaterial({ map: tx, roughness: s.scr ? 0.25 : 0.55, metalness: s.scr ? 0.2 : 0.05 });
        const side = new T.MeshStandardMaterial({ color: new T.Color(s.side), roughness: 0.5, metalness: 0.1 });
        disposables.push(geo, tx, face, side);
        const m = new T.Mesh(geo, [face, side]);
        m.position.set(s.p[0], s.p[1], s.p[2]);
        m.rotation.set(rnd(-0.6, 0.6), rnd(-0.8, 0.8), rnd(-0.6, 0.6));
        scene.add(m);
        objs.push({ mesh: m, baseY: s.p[1], spin: [rnd(0.05, 0.18), rnd(0.08, 0.22), rnd(0.02, 0.1)], ph: rnd(0, 6.28) });
      }

      let mx = 0, my = 0, on = true, raf = 0, last = 0;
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
        const dt = Math.min(0.05, (t - last) / 1000 || 0);
        last = t;
        for (const o of objs) {
          o.mesh.rotation.x += o.spin[0] * dt * speed;
          o.mesh.rotation.y += o.spin[1] * dt * speed;
          o.mesh.rotation.z += o.spin[2] * dt * speed;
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
        const img = texs[2].image as HTMLCanvasElement;
        screen(img.getContext("2d")!);
        scrTex.forEach((t) => (t.needsUpdate = true));
      });
      raf = requestAnimationFrame(loop);

      cleanup = () => {
        cancelAnimationFrame(raf);
        removeEventListener("pointermove", onMove);
        ro.disconnect();
        io.disconnect();
        disposables.forEach((d) => d.dispose());
        ren.dispose();
      };
    });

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
