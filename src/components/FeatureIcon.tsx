import type { FeatureIcon as Kind } from "@/content/copy/types";
import { dotsPath } from "./dots";

const shapes: Record<Kind, (x: number, y: number) => boolean> = {
  card: (x, y) => Math.abs(y) < 3 && Math.abs(x) < 4.5 && (Math.abs(y) > 2 || Math.abs(x) > 3.5 || y === -1),
  node: (x, y) => (Math.hypot(x, y) < 4.6 && Math.hypot(x, y) > 3) || Math.hypot(x, y) < 1.5,
  stack: (x, y) => Math.abs(x) < 4 && [-3, 0, 3].includes(y),
  bolt: (x, y) => Math.abs(x + y * 0.5) < 1.3 && Math.abs(y) < 4.6,
};

export function FeatureIcon({ kind }: { kind: Kind }) {
  const dots: { cx: number; cy: number; r: number }[] = [];
  for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) if (shapes[kind](x, y)) dots.push({ cx: 22 + x * 4.6, cy: 22 + y * 4.6, r: 1.5 });
  return (
    <svg viewBox="0 0 44 44" aria-hidden="true">
      <path d={dotsPath(dots)} fill="#fff" />
    </svg>
  );
}
