import { market } from "@/config/markets";
import { axis as kzAxis } from "./kz/axis";
import type { AxisContent } from "./types";

/** Контент выбирается по рынку (NEXT_PUBLIC_MARKET). */
const registry: Record<string, AxisContent> = { kz: kzAxis };

export const site: AxisContent = registry[market.id] ?? kzAxis;
export type * from "./types";
