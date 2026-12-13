import { market } from "@/config/markets";
import { shop as kzShop } from "./kz/shop";
import { ui as kzUi } from "./kz/ui";
import { shop as euShop } from "./eu/shop";
import { ui as euUi } from "./eu/ui";
import type { ShopContent, UiText } from "./types";

/** Контент выбирается по рынку (NEXT_PUBLIC_MARKET): kz (по умолчанию) | eu. */
const registry: Record<string, ShopContent> = { kz: kzShop, eu: euShop };
const uiRegistry: Record<string, UiText> = { kz: kzUi, eu: euUi };

export const shop: ShopContent = registry[market.id] ?? kzShop;

/** Надписи интерфейса для активного рынка. */
export const ui: UiText = uiRegistry[market.id] ?? kzUi;

/** Подставляет значения в шаблон вида «Привет, {name}». */
export const fill = (s: string, vars: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));

export type * from "./types";
