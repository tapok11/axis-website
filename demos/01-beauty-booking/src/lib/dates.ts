/** Работа с датами в часовом поясе заведения (а не сервера или браузера). */
import { market } from "@/config/markets";

const TZ = market.timeZone;

function partsIn(date: Date, tz = TZ) {
  const f = new Intl.DateTimeFormat("en-US", {
    timeZone: tz,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  const p = Object.fromEntries(f.formatToParts(date).map((x) => [x.type, x.value]));
  return { y: +p.year, m: +p.month, d: +p.day, h: +p.hour, min: +p.minute, s: +p.second };
}

/** Смещение часового пояса относительно UTC в миллисекундах в момент t. */
function offsetMs(t: number, tz = TZ): number {
  const p = partsIn(new Date(t), tz);
  return Date.UTC(p.y, p.m - 1, p.d, p.h, p.min, p.s) - Math.floor(t / 1000) * 1000;
}

/** Местное время заведения → момент времени (UTC). */
export function zonedTime(ymd: string, minutes: number, tz = TZ): Date {
  const [y, m, d] = ymd.split("-").map(Number);
  const guess = Date.UTC(y, m - 1, d, Math.floor(minutes / 60), minutes % 60);
  const first = guess - offsetMs(guess, tz);
  return new Date(guess - offsetMs(first, tz));
}

/** Сегодняшняя дата в часовом поясе заведения, YYYY-MM-DD. */
export function todayYmd(now = new Date(), tz = TZ): string {
  const p = partsIn(now, tz);
  return `${p.y}-${String(p.m).padStart(2, "0")}-${String(p.d).padStart(2, "0")}`;
}

export function addDaysYmd(ymd: string, days: number): string {
  const [y, m, d] = ymd.split("-").map(Number);
  const t = new Date(Date.UTC(y, m - 1, d + days));
  return t.toISOString().slice(0, 10);
}

/** День недели (0 — вс … 6 — сб) для даты YYYY-MM-DD. */
export function weekdayOf(ymd: string): number {
  const [y, m, d] = ymd.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

/** Дата YYYY-MM-DD → Date в полдень UTC (для подписей без сдвига дня). */
export function ymdToLabelDate(ymd: string): Date {
  const [y, m, d] = ymd.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d, 12));
}

export const isYmd = (s: string) => /^\d{4}-\d{2}-\d{2}$/.test(s);
