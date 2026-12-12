import { market } from "@/config/markets";
import { shop as kzShop } from "./kz/shop";
import type { ShopContent } from "./types";

/** Контент выбирается по рынку (NEXT_PUBLIC_MARKET). */
const registry: Record<string, ShopContent> = { kz: kzShop };

export const shop: ShopContent = registry[market.id] ?? kzShop;
export type * from "./types";
