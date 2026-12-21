/**
 * График мастеров для демо. Занятость «чужими» клиентами вымышленная, но стабильная:
 * считается из хэша мастер + день + время, поэтому одинакова при каждом открытии.
 */
import { content } from "@/content";
import type { Master, Service } from "@/content";

export interface Booking {
  id: string;
  serviceId: string;
  masterId: string;
  day: string;
  /** Начало, минут от полуночи */
  start: number;
  minutes: number;
  name: string;
  status: "new" | "confirmed" | "cancelled";
}

const { open, close, step } = content.business;

export const serviceById = (id: string) => content.services.find((s) => s.id === id) as Service;
export const masterById = (id: string) => content.masters.find((m) => m.id === id) as Master;
export const mastersFor = (serviceId: string) => content.masters.filter((m) => m.services.includes(serviceId));

/** Все отметки сетки дня: 10:00, 10:30 … 20:30 */
export const gridOfDay = () => Array.from({ length: ((close - open) * 60) / step }, (_, i) => open * 60 + i * step);

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967296;
}

/** Занята ли ячейка сетки клиентом «не из демо» */
export function baseBusy(masterId: string, day: string, minute: number) {
  // Пары ячеек: визит обычно длится от часа
  const pair = minute - ((minute - open * 60) % (step * 2));
  return hash(`${masterId}|${day}|${pair}`) < 0.42;
}

const overlaps = (a: number, al: number, b: number, bl: number) => a < b + bl && b < a + al;

/** Свободен ли мастер на [start, start + minutes) */
export function isFree(masterId: string, day: string, start: number, minutes: number, bookings: Booking[], ignoreId?: string) {
  if (start + minutes > close * 60) return false;
  for (let m = start; m < start + minutes; m += step) if (baseBusy(masterId, day, m)) return false;
  return !bookings.some(
    (b) => b.id !== ignoreId && b.status !== "cancelled" && b.masterId === masterId && b.day === day && overlaps(start, minutes, b.start, b.minutes),
  );
}

export interface Slot {
  start: number;
  masterId: string;
}

/**
 * Свободные окна на день. masterId = null — «любой свободный»: на каждое время первый свободный мастер.
 * minStart — не раньше этого времени (для сегодняшнего дня: сейчас + час).
 */
export function freeSlots(serviceId: string, masterId: string | null, day: string, bookings: Booking[], minStart = 0, ignoreId?: string): Slot[] {
  const service = serviceById(serviceId);
  const masters = masterId ? [masterId] : mastersFor(serviceId).map((m) => m.id);
  const out: Slot[] = [];
  for (const start of gridOfDay()) {
    if (start < minStart) continue;
    const m = masters.find((id) => isFree(id, day, start, service.minutes, bookings, ignoreId));
    if (m) out.push({ start, masterId: m });
  }
  return out;
}
