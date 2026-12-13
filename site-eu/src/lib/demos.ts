import type { DemoLink } from "@/content";

/**
 * Адреса живых демок. По умолчанию — уже опубликованные демо (русский интерфейс, проверено 2026-12-13).
 * Переопределяются переменными DEMO_*_URL в Vercel (например, когда появятся английские версии демок).
 * Старые имена NEXT_PUBLIC_DEMO_*_URL тоже работают.
 */
const env = (name: string) => process.env[`DEMO_${name}_URL`] || process.env[`NEXT_PUBLIC_DEMO_${name}_URL`] || undefined;

const DEFAULTS = {
  SALON: "https://axis-website-taupe.vercel.app",
  BARBER: "https://axis-website-6kj8.vercel.app",
  CLINIC: "https://axis-website-b1gj.vercel.app",
  AUTOPILOT: "https://axis-website-8dw8.vercel.app",
  SHOP: "https://04-local-shop.vercel.app",
};

const clinic = (env("CLINIC") || DEFAULTS.CLINIC).replace(/\/$/, "");

const urls: Record<DemoLink["env"], string> = {
  salon: env("SALON") || DEFAULTS.SALON,
  barber: env("BARBER") || DEFAULTS.BARBER,
  clinic,
  clinicCalc: `${clinic}/calculator`,
  autopilot: env("AUTOPILOT") || DEFAULTS.AUTOPILOT,
  shop: env("SHOP") || DEFAULTS.SHOP,
};

export const demoUrl = (env: DemoLink["env"]) => urls[env] || null;

/**
 * Язык интерфейса демок: ru (по умолчанию) или en — когда в DEMO_*_URL вписаны английские версии.
 * Пока ru, рядом с кнопками честная подпись «Interface in Russian».
 */
export const demosInEnglish = (process.env.NEXT_PUBLIC_DEMOS_LANG ?? "ru").toLowerCase() === "en";

/** Подпись у салона, пока его онлайн-запись не подключена к базе. DEMO_SALON_NOTE=off — убрать. */
export const salonNoteOn = (process.env.DEMO_SALON_NOTE ?? "on").toLowerCase() !== "off";
