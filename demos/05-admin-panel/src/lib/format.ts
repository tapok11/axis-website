import { market } from "@/config/markets";
import { fill, text } from "@/content";

const money = new Intl.NumberFormat(market.locale, { style: "currency", currency: market.currency.code, maximumFractionDigits: 0 });
const number = new Intl.NumberFormat(market.locale, { maximumFractionDigits: 0 });
const compact = new Intl.NumberFormat(market.locale, { notation: "compact", maximumFractionDigits: 1 });

/** 14 900 ₸ */
export const formatMoney = (v: number) => money.format(v);
/** 14 900 */
export const formatNumber = (v: number) => number.format(v);
/** 1,2 млн — для осей графика */
export const formatCompact = (v: number) => compact.format(v);

export function ago(minutes: number) {
  if (minutes < 1) return text.units.now;
  if (minutes < 60) return fill(text.units.min, { n: minutes });
  const h = Math.round(minutes / 60);
  if (h < 24) return fill(text.units.hour, { n: h });
  return fill(text.units.day, { n: Math.round(h / 24) });
}

/** «ЧЧ:ММ» в часовом поясе заведения */
export function clock(date: Date) {
  return new Intl.DateTimeFormat(market.locale, { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: market.timeZone }).format(date);
}

/** Час в часовом поясе заведения */
export function localHour(date: Date) {
  return Number(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", hourCycle: "h23", timeZone: market.timeZone }).format(date));
}

/** «вторник, 15 декабря» */
export function longDate(date: Date) {
  return new Intl.DateTimeFormat(market.locale, { weekday: "long", day: "numeric", month: "long", timeZone: market.timeZone }).format(date);
}

/** «12 дек» — подпись столбика */
export function shortDate(date: Date) {
  return new Intl.DateTimeFormat(market.locale, { day: "numeric", month: "short", timeZone: market.timeZone }).format(date).replace(".", "");
}
