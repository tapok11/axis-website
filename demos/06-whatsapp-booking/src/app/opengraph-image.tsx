import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { content } from "@/content";

export const alt = content.meta.ogAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const bubble = (t: string, mine: boolean) => (
  <div style={{ display: "flex", alignSelf: mine ? "flex-end" : "flex-start", maxWidth: 300, padding: "12px 16px", borderRadius: 18, background: mine ? "#1d4433" : "#1d2421", fontSize: 20, lineHeight: 1.3 }}>
    {t}
  </div>
);

/** Превью ссылки для Telegram и WhatsApp: заголовок и кусочек переписки с ботом */
export default async function OgImage() {
  const [bold, body] = await Promise.all([
    readFile(join(process.cwd(), "src/assets/fonts/onest-700.ttf")),
    readFile(join(process.cwd(), "src/assets/fonts/manrope-500.ttf")),
  ]);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", padding: 64, background: "#12110f", color: "#f4efe6", fontFamily: "Body" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 640 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 28, fontFamily: "Bold" }}>
            <div style={{ display: "flex", width: 56, height: 56, borderRadius: 16, background: "#5fd39b", color: "#06281c", alignItems: "center", justifyContent: "center" }}>A</div>
            Axis Website · демо
          </div>
          <div style={{ display: "flex", fontFamily: "Bold", fontSize: 76, lineHeight: 1.02, letterSpacing: -3 }}>{content.meta.ogTitle}</div>
          <div style={{ display: "flex", fontSize: 26, color: "#aba495" }}>{content.meta.ogSubtitle}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", marginLeft: "auto", width: 380, gap: 12, padding: 22, borderRadius: 34, background: "#0d1311", border: "6px solid #26241f" }}>
          {bubble("Здравствуйте, можно на маникюр завтра?", true)}
          {bubble("Конечно! Свободно: 11:00, 13:30, 17:00", false)}
          {bubble("13:30", true)}
          {bubble("Готово, вы записаны! Напомню за сутки", false)}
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
