/**
 * Уведомления владельцу: Telegram или WhatsApp (NOTIFY_CHANNEL).
 * Ошибка отправки не ломает оформление заказа у покупателя. Без ключей — только лог в разработке.
 */
const channel = (process.env.NOTIFY_CHANNEL ?? "telegram").toLowerCase();

const escapeHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function notifyOwner(title: string, lines: [string, string][]): Promise<void> {
  try {
    if (channel === "whatsapp") return await whatsapp(title, lines);
    return await telegram(title, lines);
  } catch (e) {
    console.error("[notify] не удалось отправить уведомление", e instanceof Error ? e.message : e);
  }
}

async function telegram(title: string, lines: [string, string][]) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chat) return devLog(title, lines);
  const text = [`<b>${escapeHtml(title)}</b>`, ...lines.map(([k, v]) => `${escapeHtml(k)}: <b>${escapeHtml(v)}</b>`)].join("\n");
  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chat, text, parse_mode: "HTML", disable_web_page_preview: true }),
  });
  if (!res.ok) throw new Error(`telegram ${res.status}`);
}

/**
 * WhatsApp Cloud API (Meta). Обычный текст доходит, только если получатель писал на номер бизнеса
 * за последние 24 часа. Чтобы заказы приходили всегда, задайте WHATSAPP_TEMPLATE: одобренный в Meta
 * шаблон категории «Утилиты» с одной переменной {{1}} — в неё попадает весь заказ одной строкой.
 */
async function whatsapp(title: string, lines: [string, string][]) {
  const token = process.env.WHATSAPP_TOKEN;
  const phoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const to = process.env.WHATSAPP_TO?.replace(/\D/g, "");
  if (!token || !phoneId || !to) return devLog(title, lines);
  const template = process.env.WHATSAPP_TEMPLATE;

  const message = template
    ? {
        type: "template",
        template: {
          name: template,
          language: { code: process.env.WHATSAPP_TEMPLATE_LANG || "ru" },
          components: [
            {
              type: "body",
              // В переменных шаблона нельзя переносы строк и больше 3 пробелов подряд
              parameters: [{ type: "text", text: [title, ...lines.map(([k, v]) => `${k}: ${v}`)].join(" · ").replace(/\s+/g, " ").slice(0, 1000) }],
            },
          ],
        },
      }
    : { type: "text", text: { body: [`*${title}*`, ...lines.map(([k, v]) => `${k}: *${v}*`)].join("\n") } };

  const res = await fetch(`https://graph.facebook.com/v24.0/${phoneId}/messages`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ messaging_product: "whatsapp", to, ...message }),
  });
  if (!res.ok) throw new Error(`whatsapp ${res.status} ${(await res.text()).slice(0, 300)}`);
}

function devLog(title: string, lines: [string, string][]) {
  if (process.env.NODE_ENV !== "production") console.info(`[notify:${channel}] ${title}`, Object.fromEntries(lines));
}
