"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { shop } from "@/content";
import { formatPrice, plural } from "@/lib/format";
import { totals } from "@/lib/order";
import ProductArt from "@/components/shop/ProductArt";
import QtyStepper from "./QtyStepper";
import { cart, useCart, useDrawer } from "./store";

/** Выезжающая корзина: пересчёт на глазах и подсказка до бесплатной доставки. */
export default function CartDrawer() {
  const open = useDrawer();
  const lines = useCart();
  const panel = useRef<HTMLDivElement>(null);
  const t = totals(lines, "delivery");

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    document.documentElement.style.overflow = "hidden";
    panel.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && cart.close();
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      prev?.focus();
    };
  }, [open]);

  if (!open) return null;
  const progress = Math.min(100, Math.round((t.subtotal / shop.delivery.freeFrom) * 100));

  return (
    <div className="fixed inset-0 z-50">
      <div className="drawer-backdrop absolute inset-0 bg-[#2b1d16]/40" onClick={cart.close} aria-hidden="true" />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        tabIndex={-1}
        className="drawer-panel absolute inset-y-0 right-0 flex w-full max-w-[440px] flex-col bg-surface shadow-2xl outline-none"
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 id="cart-title" className="font-[family-name:var(--font-display)] text-2xl font-bold">
            Корзина {t.count > 0 && <span className="font-sans text-base font-medium text-muted">· {t.count} {plural(t.count, ["товар", "товара", "товаров"])}</span>}
          </h2>
          <button type="button" onClick={cart.close} className="grid size-11 place-items-center rounded-full border border-line text-xl" aria-label="Закрыть корзину">×</button>
        </div>

        {t.rows.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <p className="text-lg font-semibold">Пока пусто</p>
            <p className="text-muted">Добавьте торт или пирожные из каталога — сумма посчитается здесь.</p>
            <Link href="/#catalog" onClick={cart.close} className="btn-primary mt-2">Открыть каталог</Link>
          </div>
        ) : (
          <>
            <div className="border-b border-line px-5 py-4">
              {t.toFree > 0 ? (
                <p className="text-[15px]">До бесплатной доставки — <b>{formatPrice(t.toFree)}</b></p>
              ) : (
                <p className="text-[15px] font-semibold text-[var(--good)]">Доставка бесплатная 🎉</p>
              )}
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-surface-2" aria-hidden="true">
                <div className="h-full rounded-full bg-accent transition-[width] duration-500" style={{ width: `${progress}%` }} />
              </div>
            </div>
            <ul className="flex-1 divide-y divide-line overflow-y-auto px-5">
              {t.rows.map(({ product, qty }) => (
                <li key={product.id} className="flex items-center gap-3 py-4">
                  <ProductArt product={product} className="size-16 shrink-0 rounded-2xl bg-surface-2" />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold leading-snug">{product.name}</p>
                    <p className="text-sm text-muted">{product.size} · {formatPrice(product.price)}</p>
                    {product.preorder && <p className="text-sm text-accent">Под заказ, с завтрашнего дня</p>}
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <QtyStepper id={product.id} qty={qty} name={product.name} small />
                    <span className="text-[15px] font-semibold tabular-nums">{formatPrice(product.price * qty)}</span>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-line px-5 pt-4 pb-[max(20px,env(safe-area-inset-bottom))]">
              <p className="flex justify-between text-lg font-semibold">
                <span>Товары</span>
                <span className="tabular-nums">{formatPrice(t.subtotal)}</span>
              </p>
              <p className="mt-1 text-sm text-muted">Доставка и время — на следующем шаге</p>
              {t.belowMin ? (
                <p className="mt-4 rounded-2xl bg-accent-soft p-3 text-sm">Минимальный заказ — {formatPrice(shop.delivery.minOrder)}</p>
              ) : (
                <Link href="/checkout" onClick={cart.close} className="btn-primary mt-4 w-full min-h-14 text-base">
                  Оформить заказ <span className="btn-arrow" aria-hidden="true">→</span>
                </Link>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
