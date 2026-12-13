import type { Metadata, Viewport } from "next";
import { Onest, Playfair_Display } from "next/font/google";
import "./globals.css";
import { market } from "@/config/markets";
import { shop, ui, fill } from "@/content";
import Header from "@/components/shop/Header";
import Footer from "@/components/shop/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import StickyCart from "@/components/cart/StickyCart";

const display = Playfair_Display({ variable: "--font-display", subsets: ["latin", "cyrillic"], weight: ["600", "700"], display: "swap" });
const body = Onest({ variable: "--font-body", subsets: ["latin", "cyrillic"], weight: ["400", "500", "600", "700"], display: "swap" });

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: shop.seo.homeTitle,
  description: shop.seo.homeDescription,
  applicationName: fill(ui.siteName, { name: shop.brand.name }),
  openGraph: { type: "website", siteName: fill(ui.siteName, { name: shop.brand.name }), locale: market.ogLocale, title: shop.seo.homeTitle, description: shop.seo.homeDescription },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#f6efe6" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={market.htmlLang} className={`${display.variable} ${body.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col bg-bg text-ink">
        <a href="#main" className="sr-only z-[100] rounded-full bg-accent px-4 py-2 text-accent-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          {ui.skipLink}
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <StickyCart />
        <CartDrawer />
      </body>
    </html>
  );
}
