import "server-only";

/**
 * Хранилище записей и заявок.
 * - Если заданы SUPABASE-переменные — Supabase (PostgREST, ключ service_role только на сервере).
 * - Иначе — память процесса (режим демо: данные живут до перезапуска).
 * Защита от двойной записи: в Supabase — ограничение EXCLUDE в базе (см. supabase/migrations),
 * в памяти — проверка пересечения под тем же правилом.
 */

export interface BookingRow {
  masterId: string;
  serviceId: string;
  start: Date;
  end: Date;
  name: string;
  phone: string;
}

export interface LeadRow {
  kind: string;
  name: string;
  phone: string;
  comment?: string;
  payload?: Record<string, unknown>;
}

export interface Busy {
  masterId: string;
  start: Date;
  end: Date;
}

export class SlotTakenError extends Error {
  constructor() {
    super("slot_taken");
  }
}

interface Store {
  readonly mode: "supabase" | "memory";
  busy(masterIds: string[], from: Date, to: Date): Promise<Busy[]>;
  createBooking(row: BookingRow): Promise<{ id: string }>;
  createLead(row: LeadRow): Promise<{ id: string }>;
}

/* ---------- Supabase ---------- */
function supabaseStore(url: string, key: string): Store {
  const headers = {
    apikey: key,
    // Новые ключи sb_secret_… — не JWT, их нельзя отправлять в Authorization. Старый service_role (JWT) — можно.
    ...(key.startsWith("sb_") ? {} : { Authorization: `Bearer ${key}` }),
    "Content-Type": "application/json",
  };
  const rest = `${url.replace(/\/$/, "")}/rest/v1`;

  return {
    mode: "supabase",
    async busy(masterIds, from, to) {
      if (!masterIds.length) return [];
      const q = new URLSearchParams({
        select: "master_id,starts_at,ends_at",
        master_id: `in.(${masterIds.map((m) => `"${m}"`).join(",")})`,
        status: "neq.cancelled",
      });
      q.append("starts_at", `lt.${to.toISOString()}`);
      q.append("ends_at", `gt.${from.toISOString()}`);
      const res = await fetch(`${rest}/bookings?${q}`, { headers, cache: "no-store" });
      if (!res.ok) throw new Error(`supabase busy ${res.status}`);
      const rows = (await res.json()) as { master_id: string; starts_at: string; ends_at: string }[];
      return rows.map((r) => ({ masterId: r.master_id, start: new Date(r.starts_at), end: new Date(r.ends_at) }));
    },
    async createBooking(row) {
      const res = await fetch(`${rest}/bookings`, {
        method: "POST",
        headers: { ...headers, Prefer: "return=representation" },
        body: JSON.stringify({
          master_id: row.masterId,
          service_id: row.serviceId,
          starts_at: row.start.toISOString(),
          ends_at: row.end.toISOString(),
          name: row.name,
          phone: row.phone,
        }),
      });
      if (res.status === 409 || res.status === 400) {
        const body = await res.json().catch(() => ({}));
        // 23P01 — нарушение EXCLUDE (пересечение записей мастера)
        if (body?.code === "23P01") throw new SlotTakenError();
        throw new Error(`supabase booking ${res.status} ${body?.code ?? ""}`);
      }
      if (!res.ok) throw new Error(`supabase booking ${res.status}`);
      const [created] = (await res.json()) as { id: string }[];
      return { id: created.id };
    },
    async createLead(row) {
      const res = await fetch(`${rest}/leads`, {
        method: "POST",
        headers: { ...headers, Prefer: "return=representation" },
        body: JSON.stringify({ kind: row.kind, name: row.name, phone: row.phone, comment: row.comment ?? null, payload: row.payload ?? null }),
      });
      if (!res.ok) throw new Error(`supabase lead ${res.status}`);
      const [created] = (await res.json()) as { id: string }[];
      return { id: created.id };
    },
  };
}

/* ---------- Память (демо) ---------- */
type Mem = { bookings: (BookingRow & { id: string })[]; leads: (LeadRow & { id: string })[] };
const g = globalThis as unknown as { __axisMem?: Mem };
const mem: Mem = (g.__axisMem ??= { bookings: [], leads: [] });

const memoryStore: Store = {
  mode: "memory",
  async busy(masterIds, from, to) {
    return mem.bookings
      .filter((b) => masterIds.includes(b.masterId) && b.start < to && b.end > from)
      .map((b) => ({ masterId: b.masterId, start: b.start, end: b.end }));
  },
  async createBooking(row) {
    // Проверка и запись без await между ними — атомарно в рамках процесса
    const clash = mem.bookings.some((b) => b.masterId === row.masterId && b.start < row.end && b.end > row.start);
    if (clash) throw new SlotTakenError();
    const id = crypto.randomUUID();
    mem.bookings.push({ ...row, id });
    return { id };
  },
  async createLead(row) {
    const id = crypto.randomUUID();
    mem.leads.push({ ...row, id });
    return { id };
  },
};

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

export const store: Store = url && key ? supabaseStore(url, key) : memoryStore;
