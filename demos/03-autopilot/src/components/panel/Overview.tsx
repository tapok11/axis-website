"use client";

import { returnsByMonth, reviewGating, text } from "@/data/demo";
import BarChart from "./BarChart";
import { clientStatus, fill, usePanel } from "./store";

export default function Overview({ go }: { go: (tab: string) => void }) {
  const { state } = usePanel();
  const due = state.clients.filter((c) => clientStatus(c, state.settings.cycles) === "due");
  const rated = state.log.filter((e) => e.rating > 0);
  // Без отбора отзывов (ЕС) приглашение получает каждый, кто поставил оценку
  const toGis = reviewGating ? rated.filter((e) => e.route === "public").length : rated.length;
  const ov = text.overview;
  const negatives = state.log.filter((e) => e.route === "private" && !e.resolved);
  const avg = rated.length ? rated.reduce((s, e) => s + e.rating, 0) / rated.length : 0;
  const before = returnsByMonth.filter((m) => !m.autopilot);
  const after = returnsByMonth.filter((m) => m.autopilot);
  const mean = (a: { value: number }[]) => a.reduce((s, m) => s + m.value, 0) / a.length;
  const growth = Math.round((mean(after) / mean(before) - 1) * 100);

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label={ov.growth} value={`+${growth}%`} hint={ov.growthHint} accent />
        <Stat label={ov.publicCount} value={String(toGis)} hint={ov.publicHint} />
        <Stat label={ov.avg} value={reviewGating ? avg.toFixed(1).replace(".", ",") : avg.toFixed(1)} hint={fill(ov.avgHint, { n: rated.length })} />
        <Stat label={ov.flagged} value={String(state.log.filter((e) => e.route === "private").length)} hint={ov.flaggedHint} />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.6fr_1fr]">
        <section className="panel-card p-5 md:p-6" aria-labelledby="chart-title">
          <div className="mb-4 flex items-start justify-between gap-4">
            <div>
              <h2 id="chart-title" className="text-lg font-semibold tracking-[-0.02em]">{ov.chartTitle}</h2>
              <p className="text-sm text-muted">{ov.chartSub}</p>
            </div>
          </div>
          <BarChart
            label={ov.chartTitle}
            data={returnsByMonth.map((m) => ({ label: m.month, value: m.value, muted: !m.autopilot }))}
            highlightFrom={returnsByMonth.find((m) => m.autopilot)?.month}
          />
        </section>

        <section className="panel-card p-5 md:p-6" aria-labelledby="todo-title">
          <h2 id="todo-title" className="text-lg font-semibold tracking-[-0.02em]">{ov.todo}</h2>
          <ul className="mt-4 space-y-3">
            <li>
              <button type="button" onClick={() => go("returns")} className="flex w-full items-center justify-between gap-3 rounded-2xl bg-surface-2 p-4 text-left transition-colors hover:bg-accent-soft">
                <span>
                  <span className="block font-semibold">{fill(ov.remindDue, { n: due.length })}</span>
                  <span className="text-sm text-muted">{ov.remindDueHint}</span>
                </span>
                <span aria-hidden="true">→</span>
              </button>
            </li>
            <li>
              <button type="button" onClick={() => go("reviews")} className="flex w-full items-center justify-between gap-3 rounded-2xl bg-surface-2 p-4 text-left transition-colors hover:bg-accent-soft">
                <span>
                  <span className="flex items-center gap-2 font-semibold">
                    {negatives.length > 0 && <span className="rounded-full bg-[var(--critical)] px-2 py-0.5 text-xs text-white">{ov.important}</span>}
                    {fill(ov.negatives, { n: negatives.length })}
                  </span>
                  <span className="text-sm text-muted">{ov.negativesHint}</span>
                </span>
                <span aria-hidden="true">→</span>
              </button>
            </li>
            <li className="rounded-2xl border border-dashed border-line p-4 text-sm text-muted">
              {ov.sentThisSession} <strong className="text-ink">{state.remindersSent}</strong>
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}

function Stat({ label, value, hint, accent }: { label: string; value: string; hint: string; accent?: boolean }) {
  return (
    <div className={`rounded-3xl p-5 ${accent ? "bg-accent text-accent-ink" : "panel-card"}`}>
      <p className={`text-sm ${accent ? "opacity-85" : "text-muted"}`}>{label}</p>
      <p className="mt-2 text-4xl font-bold tracking-[-0.04em] tabular-nums">{value}</p>
      <p className={`mt-2 text-xs ${accent ? "opacity-80" : "text-muted"}`}>{hint}</p>
    </div>
  );
}
