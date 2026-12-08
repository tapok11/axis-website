import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { studio } from "@/content";

export const alt = studio.seo.homeTitle;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Превью ссылки для Telegram и WhatsApp (Приоритет 1, п. 9). */
export default async function OgImage() {
  const [display, body] = await Promise.all([
    readFile(join(process.cwd(), "src/assets/fonts/onest-700.ttf")),
    readFile(join(process.cwd(), "src/assets/fonts/manrope-500.ttf")),
  ]);
  const bg = "#f4f7f8";
  const ink = "#0f2a33";
  const accent = "#0b6874";

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: bg, color: ink, fontFamily: "Manrope" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 26 }}>
          <div style={{ display: "flex", fontFamily: "Cormorant", fontSize: 56, letterSpacing: -1 }}>{studio.brand.shortName}</div>
          <div style={{ display: "flex", padding: "12px 24px", borderRadius: 999, background: accent, color: "#fff" }}>
            {studio.hero.eyebrow}
          </div>
        </div>
        <div style={{ display: "flex", fontFamily: "Cormorant", fontSize: 96, lineHeight: 1.02, letterSpacing: -4, maxWidth: 980 }}>
          {studio.hero.title}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, opacity: 0.75 }}>
          <div style={{ display: "flex" }}>{studio.brand.tagline}</div>
          <div style={{ display: "flex" }}>{studio.brand.license}</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Cormorant", data: display, weight: 700, style: "normal" },
        { name: "Manrope", data: body, weight: 500, style: "normal" },
      ],
    },
  );
}
