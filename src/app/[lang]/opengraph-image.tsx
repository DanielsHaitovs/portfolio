import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/content/site";

export const alt = `${site.name}, freelance senior full-stack developer for payments and e-commerce`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const [anton, plex] = await Promise.all([
    readFile(join(process.cwd(), "src/assets/Anton-Regular.ttf")),
    readFile(join(process.cwd(), "src/assets/IBMPlexMono-Medium.ttf")),
  ]);
  const chips = ["Magento 2", "Next.js", "NestJS", "Stripe", "iDEAL · BLIK", "PostgreSQL"];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#000", color: "#fff", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 64, fontFamily: "Plex" }}>
        <div style={{ display: "flex", fontSize: 28, color: "#bbb", textTransform: "uppercase" }}>
          {site.name} · {site.city}, Latvia · EU
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontFamily: "Anton", fontSize: 120, lineHeight: 0.95, color: "#ff5a1f", textTransform: "uppercase" }}>
            Checkouts that
          </div>
          <div style={{ fontFamily: "Anton", fontSize: 120, lineHeight: 0.95, color: "#ecebe4", textTransform: "uppercase" }}>
            keep working
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", maxWidth: 820 }}>
            {chips.map((c) => (
              <div key={c} style={{ display: "flex", background: "#1e1e1e", border: "1px solid #333", borderRadius: 8, padding: "10px 16px", fontSize: 24, textTransform: "uppercase" }}>{c}</div>
            ))}
          </div>
          <div style={{ display: "flex", background: "#ff5a1f", color: "#140600", borderRadius: 10, padding: "16px 24px", fontSize: 30, textTransform: "uppercase" }}>
            from €{site.hourlyRate}/h
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Anton", data: anton, style: "normal", weight: 400 },
        { name: "Plex", data: plex, style: "normal", weight: 500 },
      ],
    },
  );
}
