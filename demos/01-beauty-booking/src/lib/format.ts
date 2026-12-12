import { market } from "@/config/markets";
import { studio } from "@/content";

const money = new Intl.NumberFormat(market.locale, {
  style: "currency",
  currency: market.currency.code,
  maximumFractionDigits: 0,
});

export function formatPrice(value: number, from = true): string {
  const formatted = money.format(value);
  return from ? `${market.currency.fromLabel} ${formatted}` : formatted;
}

export function formatDuration(min: number): string {
  const h = Math.floor(min / 60);
  const m = min % 60;
  const { hoursShort, minutesShort } = studio.ui;
  if (h && m) return `${h} ${hoursShort} ${m} ${minutesShort}`;
  if (h) return `${h} ${hoursShort}`;
  return `${m} ${minutesShort}`;
}

/** Оставляет только национальные цифры номера (без кода страны). */
export function phoneDigits(input: string): string {
  const cc = market.phone.countryCode.replace(/\D/g, "");
  // «+7» в начале — код страны, а не первая цифра номера (иначе маска съедает цифру при вводе)
  const t = input.trim();
  let d = (t.startsWith(market.phone.countryCode) ? t.slice(market.phone.countryCode.length) : t).replace(/\D/g, "");
  if (d.startsWith(cc) && d.length > market.phone.nationalDigits) d = d.slice(cc.length);
  else if (cc === "7" && d.startsWith("8") && d.length > market.phone.nationalDigits) d = d.slice(1);
  return d.slice(0, market.phone.nationalDigits);
}

/** Форматирует номер по маске рынка по мере ввода. */
export function formatPhone(input: string): string {
  const digits = phoneDigits(input);
  if (!digits) return "";
  const mask = market.phone.mask;
  const prefix = market.phone.countryCode;
  let out = "";
  let i = 0;
  for (const ch of mask.slice(prefix.length)) {
    if (i >= digits.length) break;
    if (ch === "#") out += digits[i++];
    else out += ch;
  }
  return `${prefix}${out}`;
}

export function isPhoneComplete(input: string): boolean {
  return phoneDigits(input).length === market.phone.nationalDigits;
}

export function formatDateLong(d: Date): string {
  return new Intl.DateTimeFormat(market.locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: market.timeZone,
  }).format(d);
}

export function formatTime(d: Date): string {
  return new Intl.DateTimeFormat(market.locale, { hour: "2-digit", minute: "2-digit", timeZone: market.timeZone }).format(d);
}
