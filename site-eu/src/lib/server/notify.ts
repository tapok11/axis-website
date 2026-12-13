import "server-only";
import { STUDIO_EMAIL } from "@/lib/contacts";

/**
 * Уведомления владельцу:
 * - Telegram или WhatsApp (NOTIFY_CHANNEL);
 * - плюс письмо на email через Resend, если задан RESEND_API_KEY (адрес — LEAD_EMAIL_TO или почта студии).
 * Каналы работают независимо. Ошибка отправки не ломает заявку — она уже сохранена.
 */
const channel = (process.env.NOTIFY_CHANNEL ?? "telegram").toLowerCase();

const escapeHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function notifyOwner(title: string, lines: [string, string][], opts: { replyTo?: string } = {}): Promise<void> {
  const messenger = channel === "whatsapp" ? whatsapp(title, lines) : telegram(title, lines);
  const results = await Promise.allSettled([messenger, email(title, lines, opts.replyTo)]);
  for (const r of results) {
    if (r.status === "rejected") console.error("[notify] не удалось отправить уведомление", r.reason instanceof Error ? r.reason.message : r.reason);
  }
}

/** Простая проверка адреса, чтобы в заголовки письма не попало ничего лишнего. */
const isEmail = (s: string) => /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(s) && s.length <= 254;

async function email(title: string, lines: [string, string][], replyTo?: string) {
  const key = process.env.RESEND_API_KEY;
  // По умолчанию — рабочая почта студии из src/lib/contacts.ts
  const to = (process.env.LEAD_EMAIL_TO || STUDIO_EMAIL).split(",").map((s) => s.trim()).filter(isEmail);
  if (!key || to.length === 0) return;
  const from = process.env.LEAD_EMAIL_FROM || "Axis Website <onboarding@resend.dev>";
  const rows = lines
    .map(([k, v]) => `<tr><td style="padding:6px 16px 6px 0;color:#666;vertical-align:top">${escapeHtml(k)}</td><td style="padding:6px 0;font-weight:600;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`)
    .join("");
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#111"><h2 style="margin:0 0 16px">${escapeHtml(title)}</h2><table style="border-collapse:collapse">${rows}</table><p style="margin-top:20px;color:#666;font-size:13px">Чтобы ответить клиенту, просто нажмите «Ответить».</p></div>`;
  const text = [title, "", ...lines.map(([k, v]) => `${k}: ${v}`)].join("\n");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to, subject: title, html, text, ...(replyTo && isEmail(replyTo) ? { reply_to: replyTo } : {}) }),
  });
  if (!res.ok) throw new Error(`email ${res.status}`);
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

async function whatsapp(title: string, lines: [string, string][]) {
  const token = process.env.WHATSAPP_TOKEN;
  const phoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const to = process.env.WHATSAPP_TO;
  if (!token || !phoneId || !to) return devLog(title, lines);
  const body = [`*${title}*`, ...lines.map(([k, v]) => `${k}: *${v}*`)].join("\n");
  const res = await fetch(`https://graph.facebook.com/v21.0/${phoneId}/messages`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ messaging_product: "whatsapp", to, type: "text", text: { body } }),
  });
  if (!res.ok) throw new Error(`whatsapp ${res.status}`);
}

function devLog(title: string, lines: [string, string][]) {
  if (process.env.NODE_ENV !== "production") console.info(`[notify:${channel}] ${title}`, Object.fromEntries(lines));
}
