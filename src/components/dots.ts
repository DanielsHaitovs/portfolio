// Many dots as one SVG path, so an icon is a single element instead of up to 80 circles.
export function dotsPath(dots: { cx: number; cy: number; r: number }[]) {
  const n = (v: number) => +v.toFixed(2);
  return dots.map(({ cx, cy, r }) => `M${n(cx - r)} ${n(cy)}a${r} ${r} 0 1 0 ${n(2 * r)} 0a${r} ${r} 0 1 0 ${n(-2 * r)} 0`).join("");
}
