"use client";
import { ui, fill } from "@/content";

import { cart, useCart } from "./store";

export default function CartButton() {
  const lines = useCart();
  const count = lines.reduce((s, l) => s + l.qty, 0);
  return (
    <button type="button" onClick={cart.open} className="btn-primary min-h-11 px-4" aria-label={fill(ui.cart.buttonAria, { n: count })}>
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M5 8h14l-1.2 11.1a2 2 0 0 1-2 1.9H8.2a2 2 0 0 1-2-1.9Z" />
        <path d="M9 8V6a3 3 0 0 1 6 0v2" />
      </svg>
      <span className="hidden sm:inline">{ui.cart.button}</span>
      <span key={count} className={`grid min-w-6 place-items-center rounded-full bg-white/90 px-1.5 text-sm font-bold text-accent ${count ? "bump" : ""}`}>{count}</span>
    </button>
  );
}
