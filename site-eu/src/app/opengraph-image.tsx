import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/content";

export const alt = site.seo.homeTitle;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Link preview for WhatsApp, LinkedIn and Telegram. */
export default async function OgImage() {
  const [bold, body] = await Promise.all([
    readFile(join(process.cwd(), "src/assets/fonts/onest-700.ttf")),
    readFile(join(process.cwd(), "src/assets/fonts/manrope-500.ttf")),
  ]);
  const accent = "#c8f169";
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#0c0c0f", color: "#f3f2ec", fontFamily: "Body" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18, fontFamily: "Bold", fontSize: 36 }}>
            <div style={{ display: "flex", width: 56, height: 56, borderRadius: 16, background: accent }} />
            Axis Website
          </div>
          <div style={{ display: "flex", fontSize: 24, color: "#a3a2ad" }}>Web studio · Europe · €</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontFamily: "Bold", fontSize: 80, lineHeight: 1.02, letterSpacing: -3 }}>
          <div style={{ display: "flex" }}>Websites that</div>
          <div style={{ display: "flex", color: accent }}>book clients 24/7</div>
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 26 }}>
          {["Online booking", "Price calculator", "Google reviews", "GDPR ready"].map((t) => (
            <div key={t} style={{ display: "flex", padding: "10px 22px", borderRadius: 999, border: "1px solid rgba(243,242,236,0.2)" }}>{t}</div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Bold", data: bold, weight: 700, style: "normal" },
        { name: "Body", data: body, weight: 500, style: "normal" },
      ],
    },
  );
}
