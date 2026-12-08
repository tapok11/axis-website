import { studio } from "@/content";
import { calculate } from "@/lib/calculator";
import { formatPrice } from "@/lib/format";
import { notifyOwner } from "@/lib/server/notify";
import { clientIp, rateLimit } from "@/lib/server/rate-limit";
import { store } from "@/lib/server/store";
import { fieldErrors, leadSchema, readJson } from "@/lib/server/validation";

/** POST /api/lead — заявка «Остались вопросы?». */
export async function POST(req: Request) {
  const rl = await rateLimit(`lead:${clientIp(req)}`, 5, 600);
  if (!rl.ok) return Response.json({ error: "rate_limited" }, { status: 429, headers: { "Retry-After": String(rl.retryAfter) } });

  let body: unknown;
  try {
    body = await readJson(req);
  } catch {
    return Response.json({ error: "bad_request" }, { status: 400 });
  }
  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    const errors = fieldErrors(parsed.error);
    if (errors.company) return Response.json({ ok: true });
    return Response.json({ error: "validation", fields: errors }, { status: 422 });
  }
  const { name, phone, comment, calc } = parsed.data;
  // Цена считается только на сервере, по прайсу — то, что прислал браузер, не используется
  const result = calc ? calculate(calc) : null;
  if (calc && !result) return Response.json({ error: "bad_calc" }, { status: 422 });
  try {
    await store.createLead({
      kind: result ? "calculator" : "question",
      name,
      phone,
      comment,
      payload: result
        ? { treatment: result.treatment.name, option: result.optionLabel, units: result.units, addons: result.addons, total: result.total }
        : undefined,
    });
    const lines: [string, string][] = [
      ["Имя", name],
      ["Телефон", phone],
    ];
    if (result) {
      lines.push(
        ["Услуга", `${result.treatment.name} — ${result.optionLabel}`],
        ["Количество", String(result.units)],
        ["Дополнительно", result.addons.join(", ") || "—"],
        ["Расчёт", `${formatPrice(result.min, false)} – ${formatPrice(result.max, false)}`],
      );
    } else lines.push(["Вопрос", comment || "—"]);
    await notifyOwner(`${result ? "Заявка с калькулятора" : "Новая заявка"} — ${studio.brand.name}`, lines);
    return Response.json({ ok: true }, { status: 201 });
  } catch (e) {
    console.error("[lead]", e instanceof Error ? e.message : e);
    return Response.json({ error: "server_error" }, { status: 500 });
  }
}
