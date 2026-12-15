import { kz } from "./kz";
import type { MarketConfig } from "./types";

const markets: Record<string, MarketConfig> = { kz };

/** Активный рынок. Меняется переменной NEXT_PUBLIC_MARKET (по умолчанию kz; другие рынки — по мере появления). */
export const market: MarketConfig = markets[process.env.NEXT_PUBLIC_MARKET ?? "kz"] ?? kz;

export type { MarketConfig } from "./types";
