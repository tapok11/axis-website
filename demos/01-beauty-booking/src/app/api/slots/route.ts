import { isYmd } from "@/lib/dates";
import { findService } from "@/lib/schedule";
import { dayInHorizon, freeSlots } from "@/lib/server/availability";
import { clientIp, rateLimit } from "@/lib/server/rate-limit";

/** GET /api/slots?service=…&master=…|any&date=YYYY-MM-DD — свободные окна. */
export async function GET(req: Request) {
  const rl = await rateLimit(`slots:${clientIp(req)}`, 60, 60);
  if (!rl.ok) return Response.json({ error: "rate_limited" }, { status: 429, headers: { "Retry-After": String(rl.retryAfter) } });

  const url = new URL(req.url);
  const service = findService(url.searchParams.get("service") ?? "");
  const master = url.searchParams.get("master") ?? "any";
  const date = url.searchParams.get("date") ?? "";
  if (!service || !isYmd(date) || !dayInHorizon(date) || master.length > 64) {
    return Response.json({ error: "bad_request" }, { status: 400 });
  }
  try {
    const slots = await freeSlots(service, master, date);
    return Response.json({ slots }, { headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    console.error("[slots]", e instanceof Error ? e.message : e);
    return Response.json({ error: "server_error" }, { status: 500 });
  }
}
