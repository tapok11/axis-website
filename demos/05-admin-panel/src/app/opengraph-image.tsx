import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { content } from "@/content";

export const alt = content.meta.ogAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Превью ссылки для Telegram и WhatsApp: тёмная панель с цифрами и столбиками */
export default async function OgImage() {
  const [bold, body] = await Promise.all([
    readFile(join(process.cwd(), "src/assets/fonts/onest-700.ttf")),
    readFile(join(process.cwd(), "src/assets/fonts/manrope-500.ttf")),
  ]);
  const bars = content.daily.revenue.slice(-9, -1);
  const max = Math.max(...bars);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", padding: 64, background: "#12110f", color: "#f4efe6", fontFamily: "Body" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 650 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 30, fontFamily: "Bold" }}>
            <div style={{ display: "flex", width: 56, height: 56, borderRadius: 16, background: "#e2bf8f", color: "#1a140c", alignItems: "center", justifyContent: "center" }}>A</div>
            {content.text.brand.name}
          </div>
          <div style={{ display: "flex", fontFamily: "Bold", fontSize: 68, lineHeight: 1.04, letterSpacing: -2.5 }}>{content.meta.ogTitle}</div>
          <div style={{ display: "flex", fontSize: 26, color: "#aba495" }}>{content.meta.ogSubtitle}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", marginLeft: "auto", width: 380, gap: 18 }}>
          <div style={{ display: "flex", flexDirection: "column", padding: 26, borderRadius: 28, background: "#1a1916", border: "1px solid rgba(244,239,230,0.1)" }}>
            <div style={{ display: "flex", fontSize: 20, color: "#aba495" }}>Выручка за месяц</div>
            <div style={{ display: "flex", fontFamily: "Bold", fontSize: 50, marginTop: 6 }}>5,64 млн ₸</div>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 150, marginTop: 18 }}>
              {bars.map((v, i) => (
                <div key={i} style={{ display: "flex", flex: 1, height: (v / max) * 150, borderRadius: "6px 6px 0 0", background: i === bars.length - 1 ? "#e2bf8f" : "#c08a40" }} />
              ))}
            </div>
          </div>
          <div style={{ display: "flex", gap: 18 }}>
            <div style={{ display: "flex", flexDirection: "column", flex: 1, padding: 22, borderRadius: 24, background: "#1a1916", border: "1px solid rgba(244,239,230,0.1)" }}>
              <div style={{ display: "flex", fontSize: 18, color: "#aba495" }}>Рейтинг 2GIS</div>
              <div style={{ display: "flex", fontFamily: "Bold", fontSize: 40, marginTop: 4 }}>4,9 из 5</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", flex: 1, padding: 22, borderRadius: 24, background: "#1a1916", border: "1px solid rgba(244,239,230,0.1)" }}>
              <div style={{ display: "flex", fontSize: 18, color: "#aba495" }}>Записи сегодня</div>
              <div style={{ display: "flex", fontFamily: "Bold", fontSize: 40, marginTop: 4 }}>9</div>
            </div>
          </div>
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
