import { studio } from "@/content";
import { findService } from "@/lib/schedule";
import { formatDateLong, formatTime } from "@/lib/format";
import { dayInHorizon, mastersFreeAt } from "@/lib/server/availability";
import { notifyOwner } from "@/lib/server/notify";
import { clientIp, rateLimit } from "@/lib/server/rate-limit";
import { SlotTakenError, store } from "@/lib/server/store";
import { bookingSchema, fieldErrors, readJson } from "@/lib/server/validation";

/** POST /api/booking — создать запись. Все проверки — здесь, на сервере. */
export async function POST(req: Request) {
  const rl = await rateLimit(`booking:${clientIp(req)}`, 5, 600);
  if (!rl.ok) return Response.json({ error: "rate_limited" }, { status: 429, headers: { "Retry-After": String(rl.retryAfter) } });

  let body: unknown;
  try {
    body = await readJson(req);
  } catch {
    return Response.json({ error: "bad_request" }, { status: 400 });
  }
  const parsed = bookingSchema.safeParse(body);
  if (!parsed.success) {
    const errors = fieldErrors(parsed.error);
    // Бот заполнил ловушку — делаем вид, что всё хорошо, но ничего не сохраняем
    if (errors.company) return Response.json({ ok: true });
    return Response.json({ error: "validation", fields: errors }, { status: 422 });
  }
  const data = parsed.data;
  const service = findService(data.serviceId);
  if (!service || !dayInHorizon(data.date)) return Response.json({ error: "bad_request" }, { status: 400 });

  const start = new Date(data.start);
  const end = new Date(start.getTime() + service.durationMin * 60000);

  try {
    const free = await mastersFreeAt(service, data.masterId, start, data.date);
    if (!free.length) return Response.json({ error: "slot_taken" }, { status: 409 });

    // «Любой мастер» — пробуем свободных по очереди, пока база не примет запись
    let saved: { id: string; masterId: string } | null = null;
    for (const masterId of free) {
      try {
        const { id } = await store.createBooking({ masterId, serviceId: service.id, start, end, name: data.name, phone: data.phone });
        saved = { id, masterId };
        break;
      } catch (e) {
        if (!(e instanceof SlotTakenError)) throw e;
      }
    }
    if (!saved) return Response.json({ error: "slot_taken" }, { status: 409 });

    const master = studio.masters.find((m) => m.id === saved.masterId);
    await notifyOwner(`Новая запись — ${studio.brand.name}`, [
      ["Услуга", service.name],
      ["Мастер", master?.name ?? saved.masterId],
      ["Когда", `${formatDateLong(start)}, ${formatTime(start)}`],
      ["Имя", data.name],
      ["Телефон", data.phone],
    ]);

    return Response.json({ ok: true, id: saved.id, masterId: saved.masterId, start: start.toISOString() }, { status: 201 });
  } catch (e) {
    console.error("[booking]", e instanceof Error ? e.message : e);
    return Response.json({ error: "server_error" }, { status: 500 });
  }
}
