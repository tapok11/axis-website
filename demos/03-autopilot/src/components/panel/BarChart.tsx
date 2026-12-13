"use client";

import { useState } from "react";
import { text as panelText } from "@/data/demo";

/**
 * Столбчатая диаграмма для одной серии: тонкие столбцы со скруглённым верхом,
 * спокойная сетка, подсказка при наведении/фокусе, подпись только у последнего значения.
 * Для доступности рядом есть таблица (sr-only).
 */
export default function BarChart({
  data,
  label,
  unit = "",
  highlightFrom,
}: {
  data: { label: string; value: number; muted?: boolean }[];
  label: string;
  unit?: string;
  highlightFrom?: string;
}) {
  const [hover, setHover] = useState<number | null>(null);
  const W = 560;
  const H = 220;
  const pad = { t: 16, r: 8, b: 28, l: 32 };
  const max = Math.ceil(Math.max(...data.map((d) => d.value)) / 20) * 20;
  const innerW = W - pad.l - pad.r;
  const innerH = H - pad.t - pad.b;
  const band = innerW / data.length;
  const barW = Math.min(40, band * 0.5);
  const y = (v: number) => pad.t + innerH - (v / max) * innerH;
  const ticks = [0, max / 2, max];

  return (
    <figure className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={label}>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} stroke="var(--line)" strokeWidth={1} />
            <text x={pad.l - 8} y={y(t) + 4} textAnchor="end" className="fill-muted text-[11px]">{t}</text>
          </g>
        ))}
        {data.map((d, i) => {
          const x = pad.l + band * i + (band - barW) / 2;
          const top = y(d.value);
          const h = pad.t + innerH - top;
          const r = Math.min(4, h);
          const active = hover === i;
          return (
            <g key={d.label}>
              {/* Ширина зоны наведения больше самого столбца */}
              <rect
                x={pad.l + band * i}
                y={pad.t}
                width={band}
                height={innerH}
                fill="transparent"
                tabIndex={0}
                role="img"
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(null)}
                aria-label={`${d.label}: ${d.value}${unit}`}
              />
              <path
                d={`M${x},${top + h} V${top + r} Q${x},${top} ${x + r},${top} H${x + barW - r} Q${x + barW},${top} ${x + barW},${top + r} V${top + h} Z`}
                fill={d.muted ? "var(--chart-muted)" : "var(--chart)"}
                opacity={hover === null || active ? 1 : 0.55}
                className="pointer-events-none transition-opacity"
              />
              <text x={pad.l + band * i + band / 2} y={H - 8} textAnchor="middle" className="fill-muted text-[11px]">{d.label.slice(0, 3)}</text>
              {i === data.length - 1 && (
                <text x={x + barW / 2} y={top - 6} textAnchor="middle" className="fill-ink text-[12px] font-semibold">{d.value}</text>
              )}
            </g>
          );
        })}
        {highlightFrom && (() => {
          const i = data.findIndex((d) => d.label === highlightFrom);
          if (i < 0) return null;
          const x = pad.l + band * i;
          return (
            <g>
              <line x1={x} x2={x} y1={pad.t - 6} y2={pad.t + innerH} stroke="var(--ink)" strokeDasharray="3 3" strokeWidth={1} opacity={0.5} />
              <text x={x + 6} y={pad.t + 4} className="fill-ink text-[11px] font-medium">{panelText.chart.connected}</text>
            </g>
          );
        })()}
      </svg>
      {hover !== null && (
        <div
          className="pointer-events-none absolute -translate-x-1/2 rounded-xl bg-ink px-3 py-2 text-xs text-bg shadow-lg"
          style={{ left: `${((pad.l + band * hover + band / 2) / W) * 100}%`, top: `${(y(data[hover].value) / H) * 100 - 22}%` }}
        >
          <span className="block opacity-70">{data[hover].label}</span>
          <span className="font-semibold">{data[hover].value}{unit}</span>
        </div>
      )}
      <table className="sr-only">
        <caption>{label}</caption>
        <tbody>
          {data.map((d) => (
            <tr key={d.label}><th scope="row">{d.label}</th><td>{d.value}{unit}</td></tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
