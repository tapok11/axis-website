import { market } from "@/config/markets";
import { clinic as kzClinic } from "./kz/clinic";
import type { ClinicContent } from "./types";

/** Контент выбирается по рынку (NEXT_PUBLIC_MARKET). */
const registry: Record<string, ClinicContent> = { kz: kzClinic };

export const studio: ClinicContent = registry[market.id] ?? kzClinic;
export type * from "./types";
