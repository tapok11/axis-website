"use client";

import { useState } from "react";
import { content, text } from "@/content";
import { formatCompact, formatMoney, formatNumber, shortDate } from "@/lib/format";
import { Hint, Segmented, useNow } from "./ui";

type Metric = "revenue" | "bookings";
type Period = "days" | "weeks";

const DAY = 86400000;

/** Красивый верх оси: 1, 2, 2.5, 5 × 10ⁿ */
function niceMax(v: number) {
  const p = 10 ** Math.floor(Math.log10(v));
  return [1, 2, 2.5, 5, 10].map((m) => m * p).find((m) => m >= v) ?? v;
}

/**
 * Столбчатый график одной серии (выручка или записи) — без легенды, одна ось.
 * Каждый столбик — кнопка: наведение, нажатие или клавиатура показывают значение.
 * Последний столбик — неполный период (сегодня / эта неделя), он приглушён и подписан.
 */
export default function Chart() {
  const [metric, setMetric] = useState<Metric>("revenue");
  const [period, setPeriod] = useState<Period>("days");
  const src = period === "days" ? content.daily : content.weekly;
  const values = src[metric];
  const [picked, setPicked] = useState<number | null>(null);
  const now = useNow();

  const last = values.length - 1;
  const sel = picked !== null && picked <= last ? picked : last - 1;
  const max = niceMax(Math.max(...values) * 1.08);
  const fmt = (v: number) => (metric === "revenue" ? formatMoney(v) : `${formatNumber(v)} ${text.overview.chartBookings.toLowerCase()}`);

  const label = (i: number) => {
    if (i === last) return period === "days" ? text.overview.chartToday : text.overview.chartThisWeek;
    if (now === null) return "";
    const back = period === "days" ? last - i : (last - i) * 7;
    const d = new Date(now - back * DAY);
    if (period === "days") return shortDate(d);
    const monday = new Date(d.getTime() - ((d.getDay() + 6) % 7) * DAY);
    return `нед. с ${shortDate(monday)}`;
  };

  return (
    <section aria-labelledby="chart-title" className="card p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="chart-title" className="text-lg font-bold tracking-[-0.02em]">{text.overview.chartTitle}</h2>
        <div className="flex flex-wrap gap-2">
          <Segmented
            label={text.overview.chartMetric}
            value={metric}
            onChange={(v) => setMetric(v)}
            options={[
              { id: "revenue", label: text.overview.chartRevenue },
              { id: "bookings", label: text.overview.chartBookings },
            ]}
          />
          <Segmented
            label={text.overview.chartPeriod}
            value={period}
            onChange={(v) => {
              setPeriod(v);
              setPicked(null);
            }}
            options={[
              { id: "days", label: text.overview.chartDays },
              { id: "weeks", label: text.overview.chartWeeks },
            ]}
          />
        </div>
      </div>

      <div className="mt-5 flex items-baseline gap-3" aria-live="polite">
        <p className="num text-3xl md:text-4xl">{fmt(values[sel])}</p>
        <p className="text-sm text-muted">{label(sel)}</p>
      </div>

      <div className="relative mt-5 h-52 md:h-60">
        {/* Сетка: 3 линии, приглушённая */}
        {[1, 0.5, 0].map((f) => (
          <div key={f} aria-hidden="true" className="absolute inset-x-0 flex items-center gap-2" style={{ bottom: `calc((100% - 28px) * ${f * 0.86} + 28px)`, transform: "translateY(50%)" }}>
            <span className="w-11 shrink-0 text-right text-[11px] text-muted tabular-nums">{f ? formatCompact(max * f) : "0"}</span>
            <span className="h-px flex-1 bg-line" />
          </div>
        ))}
        <ol className="absolute inset-y-0 right-0 left-13 flex items-end gap-[3px] md:gap-1.5" onMouseLeave={() => setPicked(null)}>
          {values.map((v, i) => {
            const h = (v / max) * 86;
            const partial = i === last;
            const on = i === sel;
            return (
              <li key={i} className="relative h-full min-w-0 flex-1">
                <button
                  type="button"
                  onMouseEnter={() => setPicked(i)}
                  onFocus={() => setPicked(i)}
                  onClick={() => setPicked(i)}
                  aria-label={`${label(i) || i + 1}: ${fmt(v)}`}
                  aria-pressed={on}
                  className="absolute inset-0 flex flex-col justify-end pb-7"
                >
                  <span
                    className="block w-full rounded-t-[4px] transition-[height,background-color] duration-500"
                    style={{
                      height: `${h}%`,
                      background: on ? "var(--accent)" : partial ? "repeating-linear-gradient(135deg, var(--chart) 0 3px, var(--chart-muted) 3px 6px)" : "var(--chart)",
                      opacity: on || partial ? 1 : 0.85,
                    }}
                  />
                </button>
                <span aria-hidden="true" className={`pointer-events-none absolute inset-x-0 bottom-0 h-6 truncate text-center text-[10px] leading-6 ${on ? "font-semibold text-ink" : "text-muted"} ${i % 2 && i !== last && i !== sel ? "max-md:invisible" : ""}`}>
                  {partial ? (period === "days" ? "сег." : "сейч.") : (label(i).split(" ").at(period === "days" ? 0 : 2) ?? "")}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
      <Hint className="mt-3">{text.tips.chart}</Hint>

      <details className="mt-4 text-sm">
        <summary className="cursor-pointer text-muted hover:text-ink">{text.overview.chartTable}</summary>
        <table className="mt-3 w-full text-left tabular-nums">
          <thead className="text-muted">
            <tr>
              <th className="py-1 font-medium">{text.overview.chartPeriod}</th>
              <th className="py-1 text-right font-medium">{metric === "revenue" ? text.overview.chartRevenue : text.overview.chartBookings}</th>
            </tr>
          </thead>
          <tbody>
            {values.map((v, i) => (
              <tr key={i} className="border-t border-line">
                <td className="py-1.5">{label(i) || i + 1}</td>
                <td className="py-1.5 text-right">{metric === "revenue" ? formatMoney(v) : formatNumber(v)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </section>
  );
}
