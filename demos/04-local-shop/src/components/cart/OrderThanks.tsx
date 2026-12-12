"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { formatPrice } from "@/lib/format";
import { dayLabel } from "@/lib/order";

type Saved = {
  number: string;
  name: string;
  method: "delivery" | "pickup";
  day: number;
  slot: string;
  items: { name: string; qty: number; sum: number }[];
  delivery: number;
  total: number;
};

const read = () => (typeof window === "undefined" ? null : sessionStorage.getItem("koritsa-last-order"));

/** Страница «Спасибо» (Приоритет 1): номер заказа, что и когда, что будет дальше. */
export default function OrderThanks() {
  const raw = useSyncExternalStore(() => () => {}, read, () => null);
  let order: Saved | null = null;
  try {
    order = raw ? (JSON.parse(raw) as Saved) : null;
  } catch {
    order = null;
  }

  return (
    <div className="section pt-12 md:pt-20">
      <div className="container-x max-w-2xl text-center">
        <span aria-hidden="true" className="mx-auto grid size-20 place-items-center rounded-full bg-accent text-4xl text-accent-ink">✓</span>
        <h1 className="h-display mt-6 text-[40px] md:text-6xl">{order ? `Заказ №${order.number} принят` : "Спасибо за заказ"}</h1>
        <p className="mx-auto mt-4 max-w-[46ch] text-lg leading-relaxed text-muted">
          {order ? `${order.name}, мы подтвердим заказ в WhatsApp. Ответим за 2 часа в рабочее время, обычно быстрее.` : "Мы подтвердим заказ в WhatsApp. Ответим за 2 часа в рабочее время."}
        </p>
        {order && (
          <div className="mt-10 rounded-3xl border border-line bg-surface p-6 text-left">
            <p className="font-semibold">
              {order.method === "delivery" ? "Доставка" : "Самовывоз"} · {dayLabel(order.day)} · {order.slot}
            </p>
            <ul className="mt-4 space-y-2 text-[15px]">
              {order.items.map((i) => (
                <li key={i.name} className="flex justify-between gap-4">
                  <span>{i.name} × {i.qty}</span>
                  <span className="tabular-nums">{formatPrice(i.sum)}</span>
                </li>
              ))}
              <li className="flex justify-between gap-4 text-muted">
                <span>Доставка</span>
                <span>{order.delivery ? formatPrice(order.delivery) : "бесплатно"}</span>
              </li>
            </ul>
            <p className="mt-4 flex justify-between border-t border-line pt-4 text-xl font-bold">
              <span>Итого</span>
              <span className="tabular-nums">{formatPrice(order.total)}</span>
            </p>
          </div>
        )}
        <p className="mt-6 rounded-2xl bg-accent-soft p-4 text-sm">
          Это демо: заказ проверен сервером, но никуда не отправлен. В рабочей версии он сразу приходит владельцу в WhatsApp или Telegram.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn-primary">На главную</Link>
          <Link href="/#catalog" className="btn-ghost">Вернуться в каталог</Link>
        </div>
      </div>
    </div>
  );
}
