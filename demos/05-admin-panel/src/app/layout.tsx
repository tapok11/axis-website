import type { Metadata, Viewport } from "next";
import { Manrope, Unbounded } from "next/font/google";
import "./globals.css";
import { market } from "@/config/markets";
import { text } from "@/content";
import { content } from "@/content";

// Заголовки и цифры — широкий гротеск Unbounded, текст — Manrope (как на сайте-визитке студии)
const display = Unbounded({ variable: "--font-display", subsets: ["latin", "cyrillic"], weight: ["500", "600"], display: "swap" });
const body = Manrope({ variable: "--font-body", subsets: ["latin", "cyrillic"], weight: ["400", "500", "600", "700"], display: "swap" });

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  "http://localhost:3000";

const { title, description } = content.meta;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: text.brand.name,
  openGraph: { type: "website", siteName: text.brand.name, locale: market.ogLocale, title, description },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
  // Демо не для поиска: ссылку дают клиентам напрямую с визитки
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#12110f", colorScheme: "dark" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={market.htmlLang} className={`${display.variable} ${body.variable} antialiased`}>
      <body className="min-h-dvh bg-bg text-ink">
        <a href="#main" className="sr-only z-[100] rounded-full bg-accent px-4 py-2 text-accent-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          {text.skipLink}
        </a>
        {children}
      </body>
    </html>
  );
}
