export const ERROR_TEXT: Record<string, string> = {
  rate_limited: "Слишком много попыток. Подождите несколько минут и попробуйте снова.",
  validation: "Проверьте, пожалуйста, поля формы.",
  bad_calc: "Расчёт устарел. Обновите страницу и попробуйте снова.",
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
