/** Общие типы записи для браузера. */
import { t } from "@/content";

export interface BookingSummary {
  serviceId: string;
  masterId: string;
  start: string;
  name: string;
}

export const BOOKING_STORAGE_KEY = "axis-booking";

export const ERROR_TEXT: Record<string, string> = t.apiErrors;

export async function postJson(url: string, body: unknown): Promise<{ status: number; data: Record<string, unknown> }> {
  try {
    const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
    return { status: res.status, data };
  } catch {
    return { status: 0, data: { error: "network" } };
  }
}
