import { eu } from "./eu";
import type { MarketConfig } from "./types";

const markets: Record<string, MarketConfig> = { eu };

/** Active market. This copy of the site is built for Europe only (NEXT_PUBLIC_MARKET=eu). */
export const market: MarketConfig = markets[process.env.NEXT_PUBLIC_MARKET ?? "eu"] ?? eu;

export type { MarketConfig } from "./types";
