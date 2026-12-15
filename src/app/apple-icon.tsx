import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#ff5a1f", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10 }}>
        <div style={{ width: 52, height: 52, borderRadius: 26, background: "#000" }} />
        <div style={{ width: 34, height: 34, borderRadius: 17, background: "#000" }} />
      </div>
    ),
    size,
  );
}
