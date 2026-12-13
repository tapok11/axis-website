import type { Metadata } from "next";
import { shop, ui } from "@/content";
import OrderThanks from "@/components/cart/OrderThanks";

export const metadata: Metadata = {
  title: shop.seo.thanksTitle,
  description: ui.thanks.metaDescription,
  robots: { index: false },
};

export default function ThanksPage() {
  return <OrderThanks />;
}
