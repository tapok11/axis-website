import { site } from "@/content";
import { notifyOwner } from "@/lib/server/notify";
import { clientIp, rateLimit } from "@/lib/server/rate-limit";
import { store } from "@/lib/server/store";
import { fieldErrors, leadSchema, readJson } from "@/lib/server/validation";

/** POST /api/lead — заявка на проект. */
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
    // Бот заполнил ловушку: делаем вид, что всё хорошо, и ничего не сохраняем
    if (errors.company) return Response.json({ ok: true });
    return Response.json({ error: "validation", fields: errors }, { status: 422 });
  }
  const { name, email, phone, niche, comment } = parsed.data;
  try {
    await store.createLead({ kind: "project", name, email, phone, comment, payload: niche ? { niche } : undefined });
    await notifyOwner(`Новая заявка (EU) — ${site.brand.name}`, [
      ["Имя", name],
      ["Email", email],
      ["Телефон", phone || "—"],
      ["Ниша", niche || "—"],
      ["Задача", comment || "—"],
    ], { replyTo: email });
    return Response.json({ ok: true }, { status: 201 });
  } catch (e) {
    console.error("[lead]", e instanceof Error ? e.message : e);
    return Response.json({ error: "server_error" }, { status: 500 });
  }
}
