import { createScene, type Scene, type SceneOptions, type SceneSize } from "./scene";

export type ToWorker =
  | { type: "init"; canvas: OffscreenCanvas; opts: SceneOptions }
  | { type: "resize"; size: SceneSize }
  | { type: "pointer"; x: number; y: number }
  | { type: "visible"; on: boolean };
/** Sent once on start: can this browser run the scene in a worker? */
export type FromWorker = { supported: boolean };

let scene: Scene | undefined;

addEventListener("message", ({ data }: MessageEvent<ToWorker>) => {
  if (data.type === "init") {
    try {
      scene = createScene(data.canvas, data.opts);
    } catch {
      // no WebGL: the gradient behind the canvas stays visible
    }
  } else if (data.type === "resize") scene?.resize(data.size);
  else if (data.type === "pointer") scene?.pointer(data.x, data.y);
  else scene?.setVisible(data.on);
});

const supported =
  typeof requestAnimationFrame === "function" &&
  typeof OffscreenCanvas !== "undefined" &&
  !!new OffscreenCanvas(1, 1).getContext("webgl2");
postMessage({ supported } satisfies FromWorker);
