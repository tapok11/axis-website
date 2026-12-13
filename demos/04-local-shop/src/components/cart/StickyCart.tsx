"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { formatPrice, plural } from "@/lib/format";
import { totals } from "@/lib/order";
import { shop, ui, fill } from "@/content";
import { cart, useCart } from "./store";

/** Закреплённая панель на телефоне (Приоритет 1): корзина и заказ всегда в одном тапе. */
export default function StickyCart() {
  const pathname = usePathname();
  const lines = useCart();
  if (pathname !== "/") return null;
  const t = totals(lines, "pickup");

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 p-3 pb-[max(12px,env(safe-area-inset-bottom))] md:hidden">
      <div className="flex items-center gap-2 rounded-full bg-dark p-1.5 pl-5 text-dark-ink shadow-[0_12px_40px_-12px_rgb(43_29_22/0.6)]">
        {t.count > 0 ? (
          <>
            <button type="button" onClick={cart.open} className="min-h-12 flex-1 text-left text-[15px] leading-tight">
              <span className="block font-semibold tabular-nums">{formatPrice(t.subtotal)}</span>
              <span className="text-sm opacity-75">{t.count} {plural(t.count, ui.itemForms)} · {ui.sticky.open}</span>
            </button>
            <Link href="/checkout" className="btn-primary px-5">{ui.sticky.checkout}</Link>
          </>
        ) : (
          <>
            <span className="flex-1 text-sm opacity-80">{fill(ui.sticky.deliveryFrom, { price: formatPrice(shop.delivery.fee) })}</span>
            <Link href="/#catalog" className="btn-primary px-5">{ui.sticky.choose}</Link>
          </>
        )}
      </div>
    </div>
  );
}
