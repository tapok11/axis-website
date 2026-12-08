import type { Metadata, Viewport } from "next";
import { Onest } from "next/font/google";
import "./globals.css";
import { market } from "@/config/markets";

const body = Onest({
  variable: "--font-body",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  "http://localhost:3000";

const title = "Axis Автопилот — отзывы в 2GIS и возврат клиентов для салона";
const description =
  "Демо-панель: бот просит оценку после визита, довольных ведёт в 2GIS, негатив перехватывает для владельца и сам напоминает клиентам о повторной записи.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "Axis Автопилот",
  openGraph: { type: "website", siteName: "Axis Автопилот", locale: market.ogLocale, title, description },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#f6f6f9" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={market.htmlLang} className={`${body.variable} antialiased`}>
      <body className="min-h-dvh bg-bg text-ink">
        <a
          href="#main"
          className="sr-only z-[100] rounded-full bg-accent px-4 py-2 text-accent-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Перейти к содержимому
        </a>
        {children}
      </body>
    </html>
  );
}
