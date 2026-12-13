/**
 * Демо-данные и надписи панели для активного рынка (NEXT_PUBLIC_MARKET: kz по умолчанию | eu).
 * Сами данные лежат в src/content/<рынок>/demo.ts.
 */
import { market } from "@/config/markets";
import { panel as kz } from "@/content/kz/demo";
import { panel as eu } from "@/content/eu/demo";
import type { PanelContent } from "@/content/types";

export type * from "@/content/types";

const registry: Record<string, PanelContent> = { kz, eu };
const panel = registry[market.id] ?? kz;

export const { services, clients, reviewLog, returnsByMonth, defaultTemplates, studioInfo, text, reviewGating } = panel;
