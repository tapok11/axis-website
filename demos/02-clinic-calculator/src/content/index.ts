import { market } from "@/config/markets";
import { clinic as kzClinic } from "./kz/clinic";
import { ui as kzUi } from "./kz/ui";
import { clinic as euClinic } from "./eu/clinic";
import { ui as euUi } from "./eu/ui";
import type { ClinicContent, UiText } from "./types";

/** Контент выбирается по рынку (NEXT_PUBLIC_MARKET): kz (по умолчанию) | eu. */
const registry: Record<string, ClinicContent> = { kz: kzClinic, eu: euClinic };
const uiRegistry: Record<string, UiText> = { kz: kzUi, eu: euUi };

export const studio: ClinicContent = registry[market.id] ?? kzClinic;

/** Общие надписи интерфейса для активного рынка. */
export const t: UiText = uiRegistry[market.id] ?? kzUi;

/** Подставляет значения в шаблон вида «Привет, {name}». */
export const fill = (s: string, vars: Record<string, string>) => s.replace(/\{(\w+)\}/g, (m, k) => vars[k] ?? m);

export type * from "./types";
