"use client";

import { MAX_QTY } from "@/lib/order";
import { cart } from "./store";

export default function QtyStepper({ id, qty, name, small = false }: { id: string; qty: number; name: string; small?: boolean }) {
  const size = small ? "size-9" : "size-11";
  return (
    <div className="inline-flex items-center rounded-full border border-line bg-surface" role="group" aria-label={`Количество: ${name}`}>
      <button type="button" onClick={() => cart.dec(id)} className={`${size} grid place-items-center rounded-full text-lg hover:bg-surface-2`} aria-label={`Убрать одну: ${name}`}>−</button>
      <span className="min-w-7 text-center text-[15px] font-semibold tabular-nums" aria-live="polite">{qty}</span>
      <button type="button" onClick={() => cart.add(id)} disabled={qty >= MAX_QTY} className={`${size} grid place-items-center rounded-full text-lg hover:bg-surface-2`} aria-label={`Добавить ещё: ${name}`}>+</button>
    </div>
  );
}
