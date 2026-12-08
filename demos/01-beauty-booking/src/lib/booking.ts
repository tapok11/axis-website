/** Общие типы записи для браузера. */
export interface BookingSummary {
  serviceId: string;
  masterId: string;
  start: string;
  name: string;
}

export const BOOKING_STORAGE_KEY = "axis-booking";

export const ERROR_TEXT: Record<string, string> = {
  slot_taken: "Это время только что заняли. Выберите, пожалуйста, другое — список обновлён.",
  rate_limited: "Слишком много попыток. Подождите несколько минут и попробуйте снова.",
  validation: "Проверьте, пожалуйста, поля формы.",
  server_error: "Не получилось отправить. Попробуйте ещё раз или позвоните нам.",
  network: "Нет связи с сервером. Проверьте интернет и попробуйте снова.",
};

export async function postJson(url: string, body: unknown): Promise<{ status: number; data: Record<string, unknown> }> {
  try {
    const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
    return { status: res.status, data };
  } catch {
    return { status: 0, data: { error: "network" } };
  }
}
