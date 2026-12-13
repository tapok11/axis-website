import type { Metadata, Viewport } from "next";
import { Onest } from "next/font/google";
import "./globals.css";
import { market } from "@/config/markets";
import { text } from "@/data/demo";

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

const { title, description } = text.meta;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: text.brand.name,
  openGraph: { type: "website", siteName: text.brand.name, locale: market.ogLocale, title, description },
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
          {text.skipLink}
        </a>
        {children}
      </body>
    </html>
  );
}
