import type { DemoLink } from "@/content";

/**
 * Адреса живых демок берутся из переменных окружения (после деплоя на Vercel).
 * NEXT_PUBLIC_* подставляются при сборке, поэтому имена записаны явно.
 */
const urls: Record<DemoLink["env"], string | undefined> = {
  salon: process.env.NEXT_PUBLIC_DEMO_SALON_URL,
  barber: process.env.NEXT_PUBLIC_DEMO_BARBER_URL,
  clinic: process.env.NEXT_PUBLIC_DEMO_CLINIC_URL,
  clinicCalc: process.env.NEXT_PUBLIC_DEMO_CLINIC_URL && `${process.env.NEXT_PUBLIC_DEMO_CLINIC_URL.replace(/\/$/, "")}/calculator`,
  autopilot: process.env.NEXT_PUBLIC_DEMO_AUTOPILOT_URL,
};

export const demoUrl = (env: DemoLink["env"]) => urls[env] || null;

/** Контакты студии для прямой связи (необязательны). */
export const directContacts = {
  whatsapp: process.env.NEXT_PUBLIC_CONTACT_WHATSAPP || null, // только цифры: 77001234567
  telegram: process.env.NEXT_PUBLIC_CONTACT_TELEGRAM || null, // имя без @
};
