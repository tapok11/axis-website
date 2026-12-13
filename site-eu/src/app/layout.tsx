import type { Metadata, Viewport } from "next";
import { Manrope, Unbounded } from "next/font/google";
import "./globals.css";
import { market } from "@/config/markets";
import { site } from "@/content";
import SmoothScroll from "@/components/providers/SmoothScroll";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import StickyCta from "@/components/site/StickyCta";
import CookieConsent from "@/components/site/CookieConsent";

// Headings: wide grotesque Unbounded, body: Manrope
const display = Unbounded({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: site.seo.homeTitle,
  description: site.seo.homeDescription,
  applicationName: site.brand.name,
  openGraph: {
    type: "website",
    siteName: site.brand.name,
    locale: market.ogLocale,
    title: site.seo.homeTitle,
    description: site.seo.homeDescription,
  },
  twitter: { card: "summary_large_image", title: site.seo.homeTitle, description: site.seo.homeDescription },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#0c0c0f", colorScheme: "dark" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={market.htmlLang} className={`${display.variable} ${body.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col bg-bg text-ink">
        <a href="#main" className="sr-only z-[100] rounded-full bg-accent px-4 py-2 text-accent-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          Skip to content
        </a>
        <SmoothScroll />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <StickyCta />
        <CookieConsent />
      </body>
    </html>
  );
}
