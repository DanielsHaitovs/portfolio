import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/content/site";
import { copies } from "@/content/copy";
import { isLocale, defaultLocale, type Locale } from "@/i18n";

// Social share card, one per language, at /<lang>/opengraph-image/card.
// Anton has no Cyrillic letters, so the Russian headline uses Oswald (the same fallback the site uses).
const size = { width: 1200, height: 630 };
const contentType = "image/png";

// Font files, read once and cached (with Cache Components, uncached file reads aren't allowed while prerendering).
async function font(name: "anton" | "oswald" | "plex"): Promise<ArrayBuffer> {
  "use cache";
  const file =
    name === "anton"
      ? await readFile(join(process.cwd(), "src/assets/Anton-Regular.ttf"))
      : name === "oswald"
        ? await readFile(join(process.cwd(), "src/assets/Oswald-Bold.ttf"))
        : await readFile(join(process.cwd(), "src/assets/IBMPlexMono-Medium.ttf"));
  return file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength) as ArrayBuffer;
}

const toLocale = (lang: string): Locale => (isLocale(lang) ? lang : defaultLocale);

export function generateImageMetadata({ params }: { params: { lang: string } }) {
  return [{ id: "card", alt: copies[toLocale(params.lang)].og.alt, size, contentType }];
}

export default async function OgImage({ params }: { params: Promise<{ lang: string }> }) {
  const locale = toLocale((await params).lang);
  const t = copies[locale];
  const cyrillic = locale === "ru";
  const [heading, plex] = await Promise.all([cyrillic ? font("oswald") : font("anton"), font("plex")]);
  const chips = ["Magento 2", "Next.js", "NestJS", "TypeScript", "PostgreSQL", "Redis"];
  const headline = { fontFamily: "Heading", fontSize: 120, lineHeight: 0.95, textTransform: "uppercase" } as const;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#000", color: "#fff", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 64, fontFamily: "Plex" }}>
        <div style={{ display: "flex", fontSize: 28, color: "#bbb", textTransform: "uppercase" }}>
          {t.name} · {t.og.place}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ ...headline, color: "#ff5a1f" }}>{t.og.lines[0]}</div>
          <div style={{ ...headline, color: "#ecebe4" }}>{t.og.lines[1]}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", maxWidth: 820 }}>
            {chips.map((c) => (
              <div key={c} style={{ display: "flex", background: "#1e1e1e", border: "1px solid #333", borderRadius: 8, padding: "10px 16px", fontSize: 24, textTransform: "uppercase" }}>{c}</div>
            ))}
          </div>
          <div style={{ display: "flex", flexShrink: 0, whiteSpace: "nowrap", background: "#ff5a1f", color: "#140600", borderRadius: 10, padding: "16px 24px", fontSize: 30, textTransform: "uppercase" }}>
            {t.price.hourly(site.hourlyRate)}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Heading", data: heading, style: "normal", weight: cyrillic ? 700 : 400 },
        { name: "Plex", data: plex, style: "normal", weight: 500 },
      ],
    },
  );
}
