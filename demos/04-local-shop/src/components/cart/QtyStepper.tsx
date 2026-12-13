"use client";
import { ui, fill } from "@/content";

import { MAX_QTY } from "@/lib/order";
import { cart } from "./store";

export default function QtyStepper({ id, qty, name, small = false }: { id: string; qty: number; name: string; small?: boolean }) {
  const size = small ? "size-9" : "size-11";
  return (
    <div className="inline-flex items-center rounded-full border border-line bg-surface" role="group" aria-label={fill(ui.qty.group, { name })}>
      <button type="button" onClick={() => cart.dec(id)} className={`${size} grid place-items-center rounded-full text-lg hover:bg-surface-2`} aria-label={fill(ui.qty.less, { name })}>−</button>
      <span className="min-w-7 text-center text-[15px] font-semibold tabular-nums" aria-live="polite">{qty}</span>
      <button type="button" onClick={() => cart.add(id)} disabled={qty >= MAX_QTY} className={`${size} grid place-items-center rounded-full text-lg hover:bg-surface-2`} aria-label={fill(ui.qty.more, { name })}>+</button>
    </div>
  );
}
