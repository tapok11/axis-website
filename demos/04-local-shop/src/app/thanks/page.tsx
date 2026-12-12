import type { Metadata } from "next";
import { shop } from "@/content";
import OrderThanks from "@/components/cart/OrderThanks";

export const metadata: Metadata = {
  title: shop.seo.thanksTitle,
  description: "Заказ оформлен. Мы подтвердим его сообщением в WhatsApp.",
  robots: { index: false },
};

export default function ThanksPage() {
  return <OrderThanks />;
}
