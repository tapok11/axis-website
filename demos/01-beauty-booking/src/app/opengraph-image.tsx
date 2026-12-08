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
    readFile(join(process.cwd(), studio.vertical === "barber" ? "src/assets/fonts/oswald-600.ttf" : "src/assets/fonts/cormorant-600.ttf")),
    readFile(join(process.cwd(), "src/assets/fonts/manrope-500.ttf")),
  ]);
  const barber = studio.vertical === "barber";
  const bg = barber ? "#111111" : "#f5efe8";
  const ink = barber ? "#f1ece4" : "#1f1a17";
  const accent = barber ? "#c9a465" : "#9c4628";

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: bg, color: ink, fontFamily: "Manrope" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 26 }}>
          <div style={{ display: "flex", fontFamily: "Cormorant", fontSize: 56, letterSpacing: -1 }}>{studio.brand.shortName}</div>
          <div style={{ display: "flex", padding: "12px 24px", borderRadius: 999, background: accent, color: barber ? "#111" : "#fff" }}>
            {studio.hero.eyebrow}
          </div>
        </div>
        <div style={{ display: "flex", fontFamily: "Cormorant", fontSize: barber ? 96 : 108, lineHeight: barber ? 1.05 : 0.95, letterSpacing: barber ? -1 : -3, textTransform: barber ? "uppercase" : "none", maxWidth: 980 }}>
          {studio.hero.title}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, opacity: 0.75 }}>
          <div style={{ display: "flex" }}>{studio.brand.tagline}</div>
          <div style={{ display: "flex" }}>{studio.contacts.hours}</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Cormorant", data: display, weight: 600, style: "normal" },
        { name: "Manrope", data: body, weight: 500, style: "normal" },
      ],
    },
  );
}
