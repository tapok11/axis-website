import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Axis Автопилот: отзывы в 2GIS и возврат клиентов";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Превью ссылки для Telegram и WhatsApp. */
export default async function OgImage() {
  const [bold, body] = await Promise.all([
    readFile(join(process.cwd(), "src/assets/fonts/onest-700.ttf")),
    readFile(join(process.cwd(), "src/assets/fonts/manrope-500.ttf")),
  ]);
  const bars = [58, 61, 55, 79, 94, 101];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", padding: 72, background: "#f6f6f9", color: "#17161f", fontFamily: "Body" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 640 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 30, fontFamily: "Bold" }}>
            <div style={{ display: "flex", width: 56, height: 56, borderRadius: 16, background: "#4b3bc9", color: "#fff", alignItems: "center", justifyContent: "center" }}>A</div>
            Axis Автопилот
          </div>
          <div style={{ display: "flex", fontFamily: "Bold", fontSize: 76, lineHeight: 1.02, letterSpacing: -3 }}>
            Отзывы в 2GIS и клиенты, которые возвращаются
          </div>
          <div style={{ display: "flex", fontSize: 28, color: "#5d5b6b" }}>Для салонов, барбершопов и клиник · Казахстан</div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 14, marginLeft: "auto", height: "100%", paddingTop: 120 }}>
          {bars.map((v, i) => (
            <div key={i} style={{ display: "flex", width: 52, height: v * 3.6, borderRadius: "10px 10px 0 0", background: i < 3 ? "#c9c6dc" : "#5b4bdb" }} />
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
