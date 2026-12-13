import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { shop, ui } from "@/content";

export const alt = shop.seo.homeTitle;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Превью ссылки для Telegram и WhatsApp. */
export default async function OgImage() {
  const [bold, body] = await Promise.all([
    readFile(join(process.cwd(), "src/assets/fonts/onest-700.ttf")),
    readFile(join(process.cwd(), "src/assets/fonts/manrope-500.ttf")),
  ]);
  const accent = "#a8324f";
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#f6efe6", color: "#2b1d16", fontFamily: "Body" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontFamily: "Bold", fontSize: 36 }}>
          <div style={{ display: "flex", width: 56, height: 56, borderRadius: 28, background: accent, color: "#fff", alignItems: "center", justifyContent: "center" }}>{ui.logoLetter}</div>
          {shop.brand.name.toUpperCase()} · {shop.brand.tagline.toLowerCase()}
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontFamily: "Bold", fontSize: 78, lineHeight: 1.04, letterSpacing: -2 }}>
          <div style={{ display: "flex" }}>{ui.og.line1}</div>
          <div style={{ display: "flex", color: accent }}>{ui.og.line2}</div>
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 26 }}>
          {ui.og.tags.map((t) => (
            <div key={t} style={{ display: "flex", padding: "10px 22px", borderRadius: 999, border: "1px solid rgba(43,29,22,0.2)" }}>{t}</div>
          ))}
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Bold", data: bold, weight: 700, style: "normal" }, { name: "Body", data: body, weight: 500, style: "normal" }] },
  );
}
