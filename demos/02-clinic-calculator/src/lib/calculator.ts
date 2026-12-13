/**
 * Расчёт стоимости лечения. Одна и та же функция работает в браузере
 * (живой расчёт) и на сервере (проверка перед отправкой заявки) —
 * цена, которую видит владелец, всегда посчитана сервером по прайсу.
 */
import { studio } from "@/content";
import type { CalcTreatment } from "@/content";

export interface CalcInput {
  treatmentId: string;
  optionId: string;
  units: number;
  addonIds: string[];
}

export interface CalcResult {
  treatment: CalcTreatment;
  optionLabel: string;
  units: number;
  addons: string[];
  total: number;
  min: number;
  max: number;
  monthly: number;
}

const round = (n: number, step = 1000) => Math.round(n / step) * step;

export function findTreatment(id: string) {
  return studio.calculator.treatments.find((t) => t.id === id);
}

/** Возвращает null, если ввод не соответствует прайсу. */
export function calculate(input: CalcInput): CalcResult | null {
  const t = findTreatment(input.treatmentId);
  if (!t) return null;
  const option = t.options.find((o) => o.id === input.optionId);
  if (!option) return null;
  const units = t.unitLabel ? Math.trunc(input.units) : 1;
  if (!Number.isFinite(units) || units < 1 || units > t.unitMax) return null;
  const addonIds = [...new Set(input.addonIds)];
  const addons = addonIds.map((id) => t.addons.find((a) => a.id === id));
  if (addons.some((a) => !a)) return null;

  let total = option.price * units;
  for (const a of addons) total += a!.perUnit ? a!.price * units : a!.price;

  const { spread, installmentMonths, roundStep = 1000, monthlyStep = 100 } = studio.calculator;
  return {
    treatment: t,
    optionLabel: option.label,
    units,
    addons: addons.map((a) => a!.label),
    total,
    min: round(total * (1 - spread), roundStep),
    max: round(total * (1 + spread), roundStep),
    monthly: round(total / installmentMonths, monthlyStep),
  };
}
