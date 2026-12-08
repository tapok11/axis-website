import { market } from "@/config/markets";
import { studio as kzSalon } from "./kz/studio";
import { barber as kzBarber } from "./kz/barber";
import type { StudioContent } from "./types";

/**
 * Контент выбирается по рынку и типу заведения:
 *   NEXT_PUBLIC_MARKET   — kz (по умолчанию) | us
 *   NEXT_PUBLIC_VERTICAL — salon (по умолчанию) | barber
 * Для нового рынка или ниши: добавить файл в src/content/<market>/ и строку сюда.
 */
const registry: Record<string, StudioContent> = {
  "kz:salon": kzSalon,
  "kz:barber": kzBarber,
};

const vertical = process.env.NEXT_PUBLIC_VERTICAL ?? "salon";

export const studio: StudioContent = registry[`${market.id}:${vertical}`] ?? kzSalon;
export type * from "./types";
