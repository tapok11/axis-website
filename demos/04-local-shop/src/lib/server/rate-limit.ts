import "server-only";

/** Ограничение частоты запросов в памяти процесса (для демо достаточно; в рабочей версии — Upstash Redis). */
const hits = new Map<string, { count: number; reset: number }>();

export function rateLimit(key: string, limit: number, windowSec: number) {
  const now = Date.now();
  const cur = hits.get(key);
  if (!cur || cur.reset < now) {
    hits.set(key, { count: 1, reset: now + windowSec * 1000 });
    return { ok: true, retryAfter: windowSec };
  }
  cur.count++;
  return { ok: cur.count <= limit, retryAfter: Math.ceil((cur.reset - now) / 1000) };
}

export function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  return (fwd?.split(",")[0] ?? req.headers.get("x-real-ip") ?? "unknown").trim();
}
