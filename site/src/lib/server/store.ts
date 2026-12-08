import "server-only";

/**
 * Хранилище заявок.
 * - Если заданы SUPABASE-переменные — Supabase (PostgREST, ключ service_role только на сервере).
 * - Иначе — память процесса (режим демо: заявки живут до перезапуска, уведомление всё равно уходит).
 */
export interface LeadRow {
  kind: string;
  name: string;
  phone: string;
  comment?: string;
  payload?: Record<string, unknown>;
}

interface Store {
  readonly mode: "supabase" | "memory";
  createLead(row: LeadRow): Promise<{ id: string }>;
}

function supabaseStore(url: string, key: string): Store {
  const rest = `${url.replace(/\/$/, "")}/rest/v1`;
  return {
    mode: "supabase",
    async createLead(row) {
      const res = await fetch(`${rest}/leads`, {
        method: "POST",
        headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=representation" },
        body: JSON.stringify({ kind: row.kind, name: row.name, phone: row.phone, comment: row.comment ?? null, payload: row.payload ?? null }),
      });
      if (!res.ok) throw new Error(`supabase lead ${res.status}`);
      const [created] = (await res.json()) as { id: string }[];
      return { id: created.id };
    },
  };
}

const g = globalThis as unknown as { __axisLeads?: (LeadRow & { id: string })[] };
const mem = (g.__axisLeads ??= []);

const memoryStore: Store = {
  mode: "memory",
  async createLead(row) {
    const id = crypto.randomUUID();
    mem.push({ ...row, id });
    return { id };
  },
};

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
export const store: Store = url && key ? supabaseStore(url, key) : memoryStore;
