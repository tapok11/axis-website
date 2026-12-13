import { market } from "@/config/markets";

const money = new Intl.NumberFormat(market.locale, { style: "currency", currency: market.currency.code, maximumFractionDigits: 0 });

export const formatPrice = (value: number) => money.format(value);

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
  const prefix = market.phone.countryCode;
  let out = "";
  let i = 0;
  for (const ch of market.phone.mask.slice(prefix.length)) {
    if (i >= digits.length) break;
    out += ch === "#" ? digits[i++] : ch;
  }
  return `${prefix}${out}`;
}

export const isPhoneComplete = (input: string) => phoneDigits(input).length === market.phone.nationalDigits;

/** Форма слова по числу для языка рынка: [один, несколько, много] («товар/товара/товаров», «item/items/items»). */
const pluralRules = new Intl.PluralRules(market.locale);
export function plural(n: number, [one, few, many]: [string, string, string]) {
  const cat = pluralRules.select(n);
  if (cat === "one") return one;
  if (cat === "few") return few;
  return many;
}
