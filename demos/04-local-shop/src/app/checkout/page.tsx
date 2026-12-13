import type { Metadata } from "next";
import { shop, ui } from "@/content";
import Breadcrumbs from "@/components/shop/Breadcrumbs";
import CheckoutForm from "@/components/cart/CheckoutForm";

export const metadata: Metadata = {
  title: shop.seo.checkoutTitle,
  description: shop.seo.checkoutDescription,
  openGraph: { title: shop.seo.checkoutTitle, description: shop.seo.checkoutDescription },
};

export default function CheckoutPage() {
  return (
    <div className="section pt-8 md:pt-12">
      <div className="container-x">
        <Breadcrumbs current={ui.checkout.title} />
        <h1 className="h-display mt-5 text-[40px] md:text-6xl">{ui.checkout.title}</h1>
        <CheckoutForm />
      </div>
    </div>
  );
}
