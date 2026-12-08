import "server-only";
import type { Service } from "@/content";
import { studio } from "@/content";
import { addDaysYmd, todayYmd, zonedTime } from "@/lib/dates";
import { HORIZON_DAYS, candidateStarts, mastersFor, type Slot } from "@/lib/schedule";
import { store, type Busy } from "./store";

/** Псевдозанятость для режима демо (без базы), чтобы календарь выглядел живым. */
function demoBusy(masterId: string, start: Date): boolean {
  if (store.mode !== "memory" || process.env.DEMO_FAKE_BUSY === "false") return false;
  const s = `${masterId}|${start.toISOString()}`;
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return (h >>> 0) / 4294967295 < 0.35;
}

const overlaps = (busy: Busy[], masterId: string, start: Date, end: Date) =>
  busy.some((b) => b.masterId === masterId && b.start < end && b.end > start);

export function dayInHorizon(ymd: string): boolean {
  const today = todayYmd();
  return ymd >= today && ymd < addDaysYmd(today, HORIZON_DAYS);
}

export async function freeSlots(service: Service, masterId: string, ymd: string): Promise<Slot[]> {
  const masters = masterId === "any" ? mastersFor(service) : mastersFor(service).filter((m) => m.id === masterId);
  if (!masters.length) return [];
  const from = zonedTime(ymd, studio.contacts.openHour * 60);
  const to = zonedTime(ymd, studio.contacts.closeHour * 60);
  const busy = await store.busy(masters.map((m) => m.id), from, to);

  const byTime = new Map<number, Slot>();
  for (const m of masters) {
    for (const start of candidateStarts(m, service, ymd)) {
      const end = new Date(start.getTime() + service.durationMin * 60000);
      if (overlaps(busy, m.id, start, end) || demoBusy(m.id, start)) continue;
      if (!byTime.has(start.getTime())) byTime.set(start.getTime(), { start: start.toISOString(), masterId: m.id });
    }
  }
  return [...byTime.entries()].sort((a, b) => a[0] - b[0]).map(([, s]) => s);
}

/** Проверяет, что окно допустимо по графику, и возвращает мастеров, у кого оно свободно. */
export async function mastersFreeAt(service: Service, masterId: string, start: Date, ymd: string): Promise<string[]> {
  const slots = await freeSlots(service, masterId, ymd);
  if (!slots.some((s) => s.start === start.toISOString())) return [];
  const candidates = masterId === "any" ? mastersFor(service) : mastersFor(service).filter((m) => m.id === masterId);
  const end = new Date(start.getTime() + service.durationMin * 60000);
  const busy = await store.busy(candidates.map((m) => m.id), start, end);
  return candidates
    .filter((m) => candidateStarts(m, service, ymd).some((d) => d.getTime() === start.getTime()))
    .filter((m) => !overlaps(busy, m.id, start, end) && !demoBusy(m.id, start))
    .map((m) => m.id);
}
