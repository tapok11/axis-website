import "server-only";
import { z } from "zod";
import { market } from "@/config/markets";
import { phoneDigits } from "@/lib/format";

/** Убирает управляющие символы и лишние пробелы. Вывод всё равно экранируется при показе. */
const clean = (s: string) => s.replace(/[\u0000-\u001f\u007f<>]/g, " ").replace(/\s+/g, " ").trim();

const name = z.string().transform(clean).pipe(z.string().min(2, "name").max(50, "name"));
const phone = z
  .string()
  .max(32)
  .transform((v) => phoneDigits(v))
  .refine((d) => d.length === market.phone.nationalDigits, "phone")
  .transform((d) => `${market.phone.countryCode}${d}`);
const consent = z.literal(true, { message: "consent" });
/** Поле-ловушка: у людей всегда пустое */
const honeypot = z.string().max(0, "bot").optional().default("");

export const leadSchema = z.object({
  name,
  phone,
  comment: z.string().max(500).transform(clean).optional().default(""),
  consent,
  company: honeypot,
  /** Параметры калькулятора — цену сервер пересчитывает сам */
  calc: z
    .object({
      treatmentId: z.string().max(32),
      optionId: z.string().max(32),
      units: z.number().int().min(1).max(32),
      addonIds: z.array(z.string().max(32)).max(10),
    })
    .optional(),
});

export async function readJson(req: Request, maxBytes = 4096): Promise<unknown> {
  const len = Number(req.headers.get("content-length") ?? 0);
  if (len > maxBytes) throw new Error("too_large");
  const text = await req.text();
  if (text.length > maxBytes) throw new Error("too_large");
  return JSON.parse(text);
}

export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    out[key] ??= issue.message;
  }
  return out;
}
