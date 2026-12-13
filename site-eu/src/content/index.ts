import { market } from "@/config/markets";
import { axis as euAxis } from "./eu/axis";
import type { AxisContent } from "./types";

/** Content is picked by market (NEXT_PUBLIC_MARKET). */
const registry: Record<string, AxisContent> = { eu: euAxis };

export const site: AxisContent = registry[market.id] ?? euAxis;
export type * from "./types";
