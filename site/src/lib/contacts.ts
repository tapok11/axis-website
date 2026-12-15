/**
 * Прямые контакты студии. Берутся только из переменных окружения (без выдуманных номеров):
 *   NEXT_PUBLIC_CONTACT_WHATSAPP — цифры номера, например 77001234567
 *   NEXT_PUBLIC_CONTACT_TELEGRAM — имя пользователя или канала без @
 *   NEXT_PUBLIC_CONTACT_EMAIL    — почта для запросов по персональным данным (необязательно)
 * Пока переменная не задана, соответствующая кнопка не показывается.
 */
const wa = (process.env.NEXT_PUBLIC_CONTACT_WHATSAPP ?? "").replace(/\D/g, "");
const tg = (process.env.NEXT_PUBLIC_CONTACT_TELEGRAM ?? "").replace(/^@/, "").trim();
const email = (process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "").trim();

const WA_TEXT = "Здравствуйте! Хочу обсудить сайт для своего бизнеса.";

export const contacts = {
  whatsapp: wa.length >= 10 ? { label: `+${wa}`, url: `https://wa.me/${wa}?text=${encodeURIComponent(WA_TEXT)}` } : null,
  telegram: /^[A-Za-z0-9_]{4,32}$/.test(tg) ? { label: `@${tg}`, url: `https://t.me/${tg}` } : null,
  email: /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email) ? { label: email, url: `mailto:${email}` } : null,
};

export const hasMessengers = Boolean(contacts.whatsapp || contacts.telegram);

/**
 * Имя основателя (NEXT_PUBLIC_FOUNDER_NAME), например «Тайып».
 * Пока не задано — строка про основателя на сайте не показывается (никаких заглушек в квадратных скобках).
 */
const founderRaw = (process.env.NEXT_PUBLIC_FOUNDER_NAME ?? "").trim();
export const founderName = founderRaw && !/[\[\]<>]/.test(founderRaw) && founderRaw.length <= 60 ? founderRaw : null;
