import { createScene, type Scene, type SceneOptions, type SceneSize } from "./scene";

export type ToWorker =
  | { type: "init"; canvas: OffscreenCanvas; opts: SceneOptions }
  | { type: "resize"; size: SceneSize }
  | { type: "pointer"; x: number; y: number }
  | { type: "visible"; on: boolean };
/**
 * "probe" is sent once on start: can this browser try the scene in a worker?
 * After init, "running" means the first frame is on screen and "failed" means it can't draw here,
 * so the page runs the scene itself instead.
 */
export type FromWorker = { type: "probe"; supported: boolean } | { type: "running" } | { type: "failed" };

const send = (m: FromWorker) => postMessage(m);
let scene: Scene | undefined;

addEventListener("message", ({ data }: MessageEvent<ToWorker>) => {
  if (data.type === "init") {
    try {
      scene = createScene(data.canvas, data.opts, () => send({ type: "running" }));
    } catch {
      send({ type: "failed" });
    }
  } else if (data.type === "resize") scene?.resize(data.size);
  else if (data.type === "pointer") scene?.pointer(data.x, data.y);
  else scene?.setVisible(data.on);
});

let supported = false;
try {
  supported =
    typeof requestAnimationFrame === "function" &&
    typeof OffscreenCanvas !== "undefined" &&
    !!new OffscreenCanvas(1, 1).getContext("webgl2");
} catch {}
send({ type: "probe", supported });
