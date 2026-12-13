export const ERROR_TEXT: Record<string, string> = {
  rate_limited: "Too many attempts. Please wait a few minutes and try again.",
  validation: "Please check the form fields.",
  server_error: "Something went wrong. Please try again in a minute.",
  network: "No connection to the server. Check your internet and try again.",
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
