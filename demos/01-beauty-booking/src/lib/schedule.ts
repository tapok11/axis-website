/**
 * Расписание: какие окна вообще возможны по графику мастеров.
 * Занятость (записи из базы) накладывается на сервере — см. src/lib/server/availability.ts.
 */
import { studio } from "@/content";
import type { Master, Service } from "@/content";
import { weekdayOf, zonedTime } from "./dates";

export const SLOT_STEP_MIN = 30;
export const HORIZON_DAYS = 14;
/** Минимальный запас до начала записи */
export const LEAD_TIME_MIN = 60;

export interface Slot {
  start: string; // ISO
  masterId: string;
}

export function findService(id: string): Service | undefined {
  return studio.services.find((s) => s.id === id);
}

export function mastersFor(service: Service | undefined): Master[] {
  if (!service) return studio.masters;
  return studio.masters.filter((m) => m.categoryIds.includes(service.categoryId));
}

/** Все теоретически возможные начала услуги у мастера в этот день. */
export function candidateStarts(master: Master, service: Service, ymd: string, now = new Date()): Date[] {
  if (!master.workDays.includes(weekdayOf(ymd))) return [];
  if (!master.categoryIds.includes(service.categoryId)) return [];
  const { openHour, closeHour } = studio.contacts;
  const minStart = now.getTime() + LEAD_TIME_MIN * 60000;
  const out: Date[] = [];
  for (let m = openHour * 60; m + service.durationMin <= closeHour * 60; m += SLOT_STEP_MIN) {
    const start = zonedTime(ymd, m);
    if (start.getTime() >= minStart) out.push(start);
  }
  return out;
}

/**
 * Есть ли в этот день хоть одно окно по графику (без учёта занятости):
 * мастер работает в этот день недели и заведение ещё не закрылось.
 * Нужна в браузере, чтобы не показывать пустые дни как доступные.
 */
export function dayHasHours(service: Service, masterId: string, ymd: string, now = new Date()): boolean {
  const masters = masterId === "any" ? mastersFor(service) : mastersFor(service).filter((m) => m.id === masterId);
  return masters.some((m) => candidateStarts(m, service, ymd, now).length > 0);
}
