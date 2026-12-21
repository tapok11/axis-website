import { text } from "@/content";

/** Куда ведёт «Хочу такого бота»: форма на сайте студии, иначе WhatsApp студии. Без адресов кнопки нет. */
export function leadHref() {
  const site = process.env.NEXT_PUBLIC_AXIS_URL;
  if (site) return `${site.replace(/\/$/, "")}/#contact`;
  const wa = (process.env.NEXT_PUBLIC_CONTACT_WHATSAPP ?? "").replace(/\D/g, "");
  if (wa) return `https://wa.me/${wa}?text=${encodeURIComponent(text.waText)}`;
  return null;
}

/** Адрес сайта студии для подписи «Сделано в Axis Website» */
export const axisUrl = () => process.env.NEXT_PUBLIC_AXIS_URL || null;
