import "server-only";
import { z } from "zod";
import { site } from "@/content";
import { isEmailValid, isPhoneValid, normalizePhone } from "@/lib/format";

/** Removes control characters and angle brackets. Output is still escaped when displayed. */
const clean = (s: string) => s.replace(/[\u0000-\u001f\u007f<>]/g, " ").replace(/\s+/g, " ").trim();

const name = z.string().transform(clean).pipe(z.string().min(2, "name").max(50, "name"));
const email = z
  .string()
  .max(254, "email")
  .transform((v) => v.trim().toLowerCase())
  .refine(isEmailValid, "email");
/** Optional, any international format */
const phone = z
  .string()
  .max(32, "phone")
  .optional()
  .default("")
  .refine(isPhoneValid, "phone")
  .transform(normalizePhone);

export const leadSchema = z.object({
  name,
  email,
  phone,
  /** Only from the list on the site — free text is rejected */
  niche: z.union([z.enum(site.contact.niches as [string, ...string[]]), z.literal("")]).optional().default(""),
  comment: z.string().max(500).transform(clean).optional().default(""),
  consent: z.literal(true, { message: "consent" }),
  /** Honeypot: always empty for humans */
  company: z.string().max(0, "bot").optional().default(""),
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
