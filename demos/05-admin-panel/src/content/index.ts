/**
 * Демо-данные и надписи админки для активного рынка (NEXT_PUBLIC_MARKET, по умолчанию kz).
 * Новый рынок — новый файл src/content/<рынок>/admin.ts той же формы.
 */
import { market } from "@/config/markets";
import { admin as kz, type AdminContent } from "./kz/admin";

const registry: Record<string, AdminContent> = { kz };

export const content: AdminContent = registry[market.id] ?? kz;
export const text = content.text;

/** Подставляет значения в шаблон вида «Привет, {name}». */
export const fill = (s: string, vars: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));

export type * from "./types";
