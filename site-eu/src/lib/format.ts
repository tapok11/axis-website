import { market } from "@/config/markets";

const money = new Intl.NumberFormat(market.locale, {
  style: "currency",
  currency: market.currency.code,
  maximumFractionDigits: 0,
});

export function formatPrice(value: number, from = true): string {
  const formatted = money.format(value);
  return from ? `${market.currency.fromLabel} ${formatted}` : formatted;
}

/**
 * International phone: keeps a leading "+" and digits, drops spaces, dashes and brackets.
 * "00" at the start is turned into "+". No country-specific mask.
 */
export function normalizePhone(input: string): string {
  const t = input.trim();
  if (!t) return "";
  const plus = t.startsWith("+") || t.startsWith("00");
  const digits = t.replace(/\D/g, "").replace(/^00/, "");
  return plus ? `+${digits}` : digits;
}

/** Empty is fine (the field is optional); otherwise 7–15 digits (E.164). */
export function isPhoneValid(input: string): boolean {
  if (!input.trim()) return true;
  if (/[^\d\s()+\-./]/.test(input)) return false;
  const n = normalizePhone(input).replace(/\D/g, "").length;
  return n >= market.phone.minDigits && n <= market.phone.maxDigits;
}

export function isEmailValid(input: string): boolean {
  return /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/.test(input.trim()) && input.trim().length <= 254;
}
