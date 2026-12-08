import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope, Oswald } from "next/font/google";
import "./globals.css";
import { market } from "@/config/markets";
import { studio } from "@/content";
import SmoothScroll from "@/components/providers/SmoothScroll";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import StickyCta from "@/components/site/StickyCta";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600", "700"],
  display: "swap",
});

// Барбершоп: плотный гротеск вместо антиквы
const displayBarber = Oswald({
  variable: "--font-display",
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600"],
  display: "swap",
});

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

// Адрес сайта для og:image: свой домен → адрес Vercel → локальный
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: studio.seo.homeTitle,
  description: studio.seo.homeDescription,
  applicationName: studio.brand.name,
  openGraph: {
    type: "website",
    siteName: studio.brand.name,
    locale: market.ogLocale,
    title: studio.seo.homeTitle,
    description: studio.seo.homeDescription,
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: studio.vertical === "barber" ? "#111111" : "#f5efe8",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={market.htmlLang}
      data-theme={studio.vertical}
      className={`${studio.vertical === "barber" ? displayBarber.variable : display.variable} ${body.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col bg-bg text-ink">
        <a
          href="#main"
          className="sr-only z-[100] rounded-full bg-accent px-4 py-2 text-accent-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Перейти к содержимому
        </a>
        <SmoothScroll />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <StickyCta />
      </body>
    </html>
  );
}
