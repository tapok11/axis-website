import { kz } from "./kz";
import { us } from "./us";
import { eu } from "./eu";
import type { MarketConfig } from "./types";

const markets: Record<string, MarketConfig> = { kz, us, eu };

/** Активный рынок. Меняется переменной NEXT_PUBLIC_MARKET (по умолчанию kz). */
export const market: MarketConfig =
  markets[process.env.NEXT_PUBLIC_MARKET ?? "kz"] ?? kz;

export type { MarketConfig } from "./types";
