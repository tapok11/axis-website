import { market } from "@/config/markets";
import { studio as kzSalon } from "./kz/studio";
import { barber as kzBarber } from "./kz/barber";
import { ui as kzUi } from "./kz/ui";
import { studio as euSalon } from "./eu/studio";
import { barber as euBarber } from "./eu/barber";
import { ui as euUi } from "./eu/ui";
import type { StudioContent, UiText } from "./types";

/**
 * Контент выбирается по рынку и типу заведения:
 *   NEXT_PUBLIC_MARKET   — kz (по умолчанию) | eu
 *   NEXT_PUBLIC_VERTICAL — salon (по умолчанию) | barber
 * Для нового рынка или ниши: добавить файл в src/content/<market>/ и строку сюда.
 */
const registry: Record<string, StudioContent> = {
  "kz:salon": kzSalon,
  "kz:barber": kzBarber,
  "eu:salon": euSalon,
  "eu:barber": euBarber,
};

const uiRegistry: Record<string, UiText> = { kz: kzUi, eu: euUi };

const vertical = process.env.NEXT_PUBLIC_VERTICAL ?? "salon";

export const studio: StudioContent = registry[`${market.id}:${vertical}`] ?? kzSalon;

/** Общие надписи интерфейса для активного рынка. */
export const t: UiText = uiRegistry[market.id] ?? kzUi;

/** Подставляет значения в шаблон вида «Привет, {name}». */
export const fill = (s: string, vars: Record<string, string>) => s.replace(/\{(\w+)\}/g, (m, k) => vars[k] ?? m);

export type * from "./types";
