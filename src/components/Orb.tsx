// Dotted orb glyph, rendered on the server as plain SVG.
export function Orb({ color, className, id }: { color: string; className?: string; id?: string }) {
  const dots: { cx: number; cy: number; r: number }[] = [];
  for (let y = -4.5; y <= 4.5; y++)
    for (let x = -4.5; x <= 4.5; x++) {
      const d = Math.hypot(x, y);
      if (d < 5) dots.push({ cx: 50 + x * 10, cy: 50 + y * 10, r: +(3.4 * (1 - d / 6.2) + 0.6).toFixed(2) });
    }
  return (
    <svg className={className} id={id} viewBox="0 0 100 100" aria-hidden="true">
      {dots.map((d, i) => (
        <circle key={i} {...d} fill={color} />
      ))}
    </svg>
  );
}
