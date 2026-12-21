import { market } from "@/config/markets";

const money = new Intl.NumberFormat(market.locale, { style: "currency", currency: market.currency.code, maximumFractionDigits: 0 });
const DAY = 86_400_000;

/** 9 000 ₸ */
export const formatMoney = (v: number) => money.format(v);

/** «ЧЧ:ММ» сейчас в часовом поясе заведения */
export function clock(date = new Date()) {
  return new Intl.DateTimeFormat(market.locale, { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: market.timeZone }).format(date);
}

/** Минуты от полуночи сейчас в часовом поясе заведения */
export function nowMinutes(date = new Date()) {
  const [h, m] = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: market.timeZone })
    .format(date)
    .split(":")
    .map(Number);
  return h * 60 + m;
}

/** Ключ дня «2026-12-21» в часовом поясе заведения: offset — сколько дней от сегодня */
export function dayKey(offset = 0, from = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "2-digit", day: "2-digit", timeZone: market.timeZone }).format(
    new Date(from.getTime() + offset * DAY),
  );
}

/** Полдень дня по ключу — чтобы форматировать без сдвига по часовым поясам */
const noon = (key: string) => new Date(`${key}T12:00:00Z`);

/** «понедельник, 22 декабря» */
export const longDay = (key: string) =>
  new Intl.DateTimeFormat(market.locale, { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).format(noon(key));

/** «пн, 22 дек» */
export const shortDay = (key: string) =>
  new Intl.DateTimeFormat(market.locale, { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" }).format(noon(key)).replace(".", "");

/** 870 → «14:30» */
export const hm = (minutes: number) => `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
