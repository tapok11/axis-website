import { market } from "@/config/markets";
import { shop } from "@/content";
import type { Product } from "@/content";

/**
 * Правила заказа — одни и те же в браузере и на сервере.
 * Браузер показывает расчёт, сервер считает его заново по каталогу (подделать цену нельзя).
 */
export type CartLine = { id: string; qty: number };
export type Method = "delivery" | "pickup";

export const MAX_QTY = 20;
const byId = new Map(shop.products.map((p) => [p.id, p]));
export const productById = (id: string): Product | undefined => byId.get(id);

export function totals(lines: CartLine[], method: Method) {
  const rows = lines
    .map((l) => ({ product: productById(l.id), qty: Math.min(Math.max(Math.floor(l.qty), 0), MAX_QTY) }))
    .filter((r): r is { product: Product; qty: number } => Boolean(r.product) && r.qty > 0);
  const subtotal = rows.reduce((s, r) => s + r.product.price * r.qty, 0);
  const count = rows.reduce((s, r) => s + r.qty, 0);
  const { fee, freeFrom, minOrder } = shop.delivery;
  const delivery = method === "delivery" && subtotal < freeFrom ? fee : 0;
  return {
    rows,
    count,
    subtotal,
    delivery,
    total: subtotal + delivery,
    toFree: Math.max(freeFrom - subtotal, 0),
    belowMin: subtotal < minOrder,
    hasPreorder: rows.some((r) => r.product.preorder),
  };
}

/** Текущий час и дата в часовом поясе магазина. */
function localNow(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: market.timeZone, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23" }).formatToParts(now);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  return { y: get("year"), m: get("month"), d: get("day"), hour: get("hour") };
}

export const DAYS = [0, 1, 2] as const;

/** Подпись дня: «Сегодня, 12 декабря». */
export function dayLabel(offset: number, now = new Date()) {
  const { y, m, d } = localNow(now);
  const date = new Date(Date.UTC(y, m - 1, d + offset, 12));
  const text = new Intl.DateTimeFormat(market.locale, { day: "numeric", month: "long", timeZone: "UTC" }).format(date);
  return `${["Сегодня", "Завтра", "Послезавтра"][offset]}, ${text}`;
}

/** Какие интервалы доступны в этот день. Сегодня — только за leadHours до начала и без тортов под заказ. */
export function availableSlots(offset: number, hasPreorder: boolean, now = new Date()) {
  const { slots, leadHours } = shop.delivery;
  if (offset !== 0) return slots;
  if (hasPreorder) return [];
  const { hour } = localNow(now);
  return slots.filter((s) => Number(s.slice(0, 2)) >= hour + leadHours);
}
