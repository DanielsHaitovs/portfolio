import * as T from "three";
import { logoPaths } from "./logoPaths";
import { type Bg, LABEL_H, MARK_H, TEXT_W, labelY, markY, tiles } from "./tiles";

// The floating tiles. No DOM access in here, so it runs in a worker (see scene.worker.ts)
// or, where workers can't use WebGL, on the page itself.
export type SceneSize = { width: number; height: number; dpr: number };
export type SceneOptions = SceneSize & { calm: boolean; text: CanvasImageSource };
export type Scene = {
  resize(s: SceneSize): void;
  pointer(x: number, y: number): void;
  setVisible(v: boolean): void;
};

type Ctx = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;
type Draw = (g: Ctx) => void;

const rnd = (a: number, b: number) => a + Math.random() * (b - a);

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

const bgs: Record<Bg, { draw: Draw; side: string }> = {
  dark: { draw: terrazzo("#141414", ["#d9d9d4", "#8f8f8a", "#5e5e5a", "#efefea"]), side: "#111111" },
  cream: { draw: terrazzo("#e4e2da", ["#121212", "#8f8f8a", "#ff5a1f", "#b9b7ae"]), side: "#cfcdc4" },
  orange: { draw: terrazzo("#ff5a1f", ["#140600", "#ffd2bd", "#b33a0c"]), side: "#c9400f" },
  marble: { draw: marble, side: "#3a2418" },
};

function drawFace(g: Ctx, t: (typeof tiles)[number], i: number, text: CanvasImageSource) {
  bgs[t.bg].draw(g);
  if (t.logo) {
    g.save();
    g.fillStyle = t.color;
    g.translate(256, 215);
    g.scale(200 / 24, 200 / 24);
    g.translate(-12, -12);
    g.fill(new Path2D(logoPaths[t.logo]));
    g.restore();
  } else if (t.mark) {
    g.drawImage(text, 0, markY(t.mark), TEXT_W, MARK_H, 0, 225 - MARK_H / 2, TEXT_W, MARK_H);
  }
  g.drawImage(text, 0, labelY(i), TEXT_W, LABEL_H, 0, 440 - 48, TEXT_W, LABEL_H);
}

function mkTex(draw: Draw) {
  const c = typeof document === "undefined" ? new OffscreenCanvas(512, 512) : document.createElement("canvas");
  c.width = c.height = 512;
  draw(c.getContext("2d") as Ctx);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.anisotropy = 4;
  return t;
}

/** Throws when WebGL is unavailable. */
export function createScene(
  canvas: HTMLCanvasElement | OffscreenCanvas,
  opts: SceneOptions,
  onFirstFrame?: () => void,
): Scene & { dispose(): void } {
  const { text, calm } = opts;
  const speed = calm ? 0.3 : 1; // slower, no bobbing, with reduced motion
  const ren = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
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
    { size: 1.4, d: 0.4, p: [2.9, 3.8, -6] },
    { size: 1.4, d: 0.4, p: [-3.6, -4.1, -6] },
  ];
  type Obj = { mesh: InstanceType<typeof T.Mesh>; baseY: number; rot: [number, number, number]; amp: [number, number, number]; f: number; ph: number };
  const objs: Obj[] = [];
  tiles.forEach((t, i) => {
    const { size: w, d, p } = layout[i];
    const geo = new T.ExtrudeGeometry(shape(w, w, w * 0.22), {
      depth: d, bevelEnabled: true, bevelThickness: 0.12, bevelSize: 0.12, bevelSegments: 5, curveSegments: 14,
    });
    geo.center();
    const tx = mkTex((g) => drawFace(g, t, i, text));
    tx.repeat.set(1 / w, 1 / w);
    tx.offset.set(0.5, 0.5);
    const faceMat = new T.MeshStandardMaterial({ map: tx, roughness: 0.5, metalness: 0.05 });
    const side = new T.MeshStandardMaterial({ color: new T.Color(bgs[t.bg].side), roughness: 0.5, metalness: 0.1 });
    const m = new T.Mesh(geo, [faceMat, side]);
    m.position.set(p[0], p[1], p[2]);
    // Tiles sway around facing the camera instead of spinning, so logos stay readable.
    const rot: [number, number, number] = [rnd(-0.25, 0.25), rnd(-0.35, 0.35), rnd(-0.2, 0.2)];
    m.rotation.set(...rot);
    scene.add(m);
    objs.push({ mesh: m, baseY: p[1], rot, amp: [rnd(0.2, 0.35), rnd(0.35, 0.6), rnd(0.05, 0.15)], f: rnd(0.7, 1.3), ph: rnd(0, 6.28) });
  });

  let mx = 0, my = 0, on = true, raf = 0;
  const resize = ({ width, height, dpr }: SceneSize) => {
    if (!width || !height) return;
    ren.setPixelRatio(dpr);
    ren.setSize(width, height, false);
    cam.aspect = width / height;
    const narrow = cam.aspect < 1;
    cam.position.z = narrow ? 24 : 16;
    cam.updateProjectionMatrix();
    objs.forEach((o, i) => (o.mesh.visible = !(narrow && i > 3)));
  };
  resize(opts);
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
    onFirstFrame?.();
    onFirstFrame = undefined;
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);

  return {
    resize,
    pointer(x, y) {
      mx = x;
      my = y;
    },
    setVisible(v) {
      if (v === on) return;
      on = v;
      cancelAnimationFrame(raf);
      if (on) raf = requestAnimationFrame(loop);
    },
    dispose() {
      cancelAnimationFrame(raf);
      for (const o of objs) {
        o.mesh.geometry.dispose();
        for (const m of o.mesh.material as InstanceType<typeof T.MeshStandardMaterial>[]) {
          m.map?.dispose();
          m.dispose();
        }
      }
      ren.dispose();
    },
  };
}
