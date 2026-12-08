import "server-only";

/**
 * Ограничение частоты запросов.
 * Upstash Redis (если заданы переменные) — работает между всеми серверами Vercel.
 * Иначе — память процесса (достаточно для демо и локального запуска).
 */
const upUrl = process.env.UPSTASH_REDIS_REST_URL;
const upToken = process.env.UPSTASH_REDIS_REST_TOKEN;

const hits = new Map<string, { count: number; reset: number }>();

export async function rateLimit(key: string, limit: number, windowSec: number): Promise<{ ok: boolean; retryAfter: number }> {
  if (upUrl && upToken) {
    try {
      const res = await fetch(`${upUrl.replace(/\/$/, "")}/pipeline`, {
        method: "POST",
        headers: { Authorization: `Bearer ${upToken}`, "Content-Type": "application/json" },
        body: JSON.stringify([
          ["INCR", `rl:${key}`],
          ["EXPIRE", `rl:${key}`, String(windowSec), "NX"],
          ["TTL", `rl:${key}`],
        ]),
        cache: "no-store",
      });
      const [incr, , ttl] = (await res.json()) as { result: number }[];
      return { ok: incr.result <= limit, retryAfter: Math.max(1, ttl.result) };
    } catch {
      // Если Redis недоступен — не блокируем людей, падаем на память
    }
  }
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
