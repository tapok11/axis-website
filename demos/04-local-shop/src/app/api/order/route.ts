import { availableSlots, totals } from "@/lib/order";
import { clientIp, rateLimit } from "@/lib/server/rate-limit";
import { fieldErrors, orderSchema, readJson } from "@/lib/server/validation";

/**
 * POST /api/order — оформление заказа.
 * Сервер заново проверяет поля, наличие товара, доступность интервала и считает сумму по каталогу.
 * Демо-режим: заказ не сохраняется и никуда не отправляется. В рабочей версии — Supabase + сообщение
 * владельцу в WhatsApp или Telegram (ключи только в переменных окружения).
 */
export async function POST(req: Request) {
  const rl = rateLimit(`order:${clientIp(req)}`, 8, 600);
  if (!rl.ok) return Response.json({ error: "rate_limited" }, { status: 429, headers: { "Retry-After": String(rl.retryAfter) } });

  let body: unknown;
  try {
    body = await readJson(req);
  } catch {
    return Response.json({ error: "bad_request" }, { status: 400 });
  }
  const parsed = orderSchema.safeParse(body);
  if (!parsed.success) {
    const errors = fieldErrors(parsed.error);
    // Бот заполнил ловушку: отвечаем «успехом» и ничего не делаем
    if (errors.company) return Response.json({ ok: true, number: "0000" });
    return Response.json({ error: "validation", fields: errors }, { status: 422 });
  }
  const o = parsed.data;
  const t = totals(o.items, o.method);
  if (t.belowMin) return Response.json({ error: "min_order" }, { status: 422 });
  if (!availableSlots(o.day, t.hasPreorder).includes(o.slot)) return Response.json({ error: "slot_taken" }, { status: 409 });

  const number = String(Math.floor(1000 + Math.random() * 9000));
  return Response.json(
    {
      ok: true,
      number,
      order: {
        name: o.name,
        method: o.method,
        day: o.day,
        slot: o.slot,
        items: t.rows.map((r) => ({ name: r.product.name, qty: r.qty, sum: r.product.price * r.qty })),
        subtotal: t.subtotal,
        delivery: t.delivery,
        total: t.total,
      },
    },
    { status: 201 },
  );
}
