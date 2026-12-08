import type { DemoLink } from "@/content";

/**
 * Адреса живых демок берутся из переменных окружения (после деплоя на Vercel).
 * Основные имена — DEMO_*_URL (без префикса: Vercel разрешает им любой тип, в том числе Secret).
 * Старые имена NEXT_PUBLIC_DEMO_*_URL тоже работают. Список демок рисуется на сервере,
 * поэтому переменные без префикса здесь доступны.
 */
const env = (name: string) => process.env[`DEMO_${name}_URL`] || process.env[`NEXT_PUBLIC_DEMO_${name}_URL`] || undefined;
const clinic = env("CLINIC");

const urls: Record<DemoLink["env"], string | undefined> = {
  salon: env("SALON"),
  barber: env("BARBER"),
  clinic,
  clinicCalc: clinic && `${clinic.replace(/\/$/, "")}/calculator`,
  autopilot: env("AUTOPILOT"),
};

export const demoUrl = (env: DemoLink["env"]) => urls[env] || null;

/** Контакты студии для прямой связи (необязательны). */
export const directContacts = {
  whatsapp: process.env.NEXT_PUBLIC_CONTACT_WHATSAPP || null, // только цифры: 77001234567
  telegram: process.env.NEXT_PUBLIC_CONTACT_TELEGRAM || null, // имя без @
};
