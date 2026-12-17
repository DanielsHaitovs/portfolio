import type { logoPaths } from "./logoPaths";

// One tile per technology. Backgrounds reuse the site's terrazzo/marble look.
export type Bg = "dark" | "cream" | "orange" | "marble";
export const ink: Record<Bg, string> = { dark: "#ecebe4", cream: "#121212", orange: "#140600", marble: "#f3e6da" };
export const tiles: { label: string; logo?: keyof typeof logoPaths; mark?: string; color: string; bg: Bg }[] = [
  { label: "Magento 2", mark: "M2", color: "#140600", bg: "orange" },
  { label: "Next.js", logo: "next", color: "#ffffff", bg: "dark" },
  { label: "NestJS", logo: "nest", color: "#E0234E", bg: "cream" },
  { label: "PostgreSQL", logo: "postgres", color: "#ffffff", bg: "marble" },
  { label: "React", logo: "react", color: "#61DAFB", bg: "dark" },
  { label: "Redis", logo: "redis", color: "#FF4438", bg: "cream" },
  { label: "PHP", logo: "php", color: "#777BB4", bg: "marble" },
  { label: "Laravel", logo: "laravel", color: "#FF2D20", bg: "dark" },
  { label: "RabbitMQ", logo: "rabbitmq", color: "#FF6600", bg: "cream" },
  { label: "BullMQ", mark: "MQ", color: "#E0234E", bg: "dark" },
];

// Text is drawn once on the page, where the web fonts live, and handed to the scene as one image:
// a 512x64 strip per label, then one 512x256 strip per text mark (e.g. "M2").
export const TEXT_W = 512;
export const LABEL_H = 64;
export const MARK_H = 256;
export const marks = tiles.flatMap((t) => (t.mark ? [t.mark] : []));
export const labelY = (i: number) => i * LABEL_H;
export const markY = (mark: string) => tiles.length * LABEL_H + marks.indexOf(mark) * MARK_H;
export const TEXT_H = tiles.length * LABEL_H + marks.length * MARK_H;
