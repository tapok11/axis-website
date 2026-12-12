import "server-only";
import { z } from "zod";
import { market } from "@/config/markets";
import { shop } from "@/content";
import { phoneDigits } from "@/lib/format";
import { MAX_QTY } from "@/lib/order";

/** Убирает управляющие символы и угловые скобки. React всё равно экранирует вывод. */
const clean = (s: string) => s.replace(/[\u0000-\u001f\u007f<>]/g, " ").replace(/\s+/g, " ").trim();

export const orderSchema = z
  .object({
    items: z
      .array(z.object({ id: z.enum(shop.products.map((p) => p.id) as [string, ...string[]]), qty: z.number().int().min(1).max(MAX_QTY) }))
      .min(1, "items")
      .max(30, "items"),
    name: z.string().transform(clean).pipe(z.string().min(2, "name").max(50, "name")),
    phone: z
      .string()
      .max(32)
      .transform((v) => phoneDigits(v))
      .refine((d) => d.length === market.phone.nationalDigits, "phone")
      .transform((d) => `${market.phone.countryCode}${d}`),
    method: z.enum(["delivery", "pickup"]),
    address: z.string().max(200).transform(clean).optional().default(""),
    day: z.number().int().min(0).max(2),
    slot: z.enum(shop.delivery.slots as [string, ...string[]], { message: "slot" }),
    comment: z.string().max(300).transform(clean).optional().default(""),
    consent: z.literal(true, { message: "consent" }),
    /** Поле-ловушка: у людей всегда пустое */
    company: z.string().max(0, "bot").optional().default(""),
  })
  .refine((o) => o.method === "pickup" || o.address.length >= 5, { path: ["address"], message: "address" });

export async function readJson(req: Request, maxBytes = 8192): Promise<unknown> {
  const len = Number(req.headers.get("content-length") ?? 0);
  if (len > maxBytes) throw new Error("too_large");
  const text = await req.text();
  if (text.length > maxBytes) throw new Error("too_large");
  return JSON.parse(text);
}

export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) out[String(issue.path[0] ?? "form")] ??= issue.message;
  return out;
}
