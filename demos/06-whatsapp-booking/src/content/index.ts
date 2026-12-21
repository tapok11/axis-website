/**
 * Демо-данные и надписи для активного рынка (NEXT_PUBLIC_MARKET, по умолчанию kz).
 * Новый рынок — новый файл src/content/<рынок>/wa.ts той же формы.
 */
import { market } from "@/config/markets";
import { wa as kz, type WaContent } from "./kz/wa";

const registry: Record<string, WaContent> = { kz };

export const content: WaContent = registry[market.id] ?? kz;
export const text = content.ui;

/** Подставляет значения в шаблон вида «Привет, {name}». */
export const fill = (s: string, vars: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));

export type * from "./types";
