"use client";

import { useState } from "react";
import { content, fill, text } from "@/content";
import { ago, formatNumber } from "@/lib/format";
import { useAdmin } from "./store";
import { Hint, Icon, SectionTitle, Stars, useNow } from "./ui";

export default function Reviews() {
  const { state, dispatch } = useAdmin();
  const now = useNow();
  const [last, setLast] = useState<number | null>(null);
  const s = state.reviewStats;

  return (
    <div className="space-y-4 md:space-y-6">
      <SectionTitle title={text.reviews.title}>
        <span className="chip bg-accent-soft text-accent">
          {content.reviews.rating.toLocaleString("ru")} ★ · +{s.newIn2gis}
        </span>
      </SectionTitle>
      <Hint>{text.tips.reviews}</Hint>

      {/* ---------- Воронка «Как это работает» ---------- */}
      <section aria-labelledby="funnel-title" className="card p-5 md:p-7">
        <h3 id="funnel-title" className="eyebrow">{text.reviews.how}</h3>
        <div className="mt-5 grid gap-3 md:grid-cols-[1fr_auto_1.2fr] md:items-center">
          <div className="rounded-2xl border border-line bg-surface-2 p-4">
            <p className="flex items-center gap-2 font-semibold"><Icon name="chat" className="size-4.5 text-accent" />{text.reviews.step1}</p>
            <p className="mt-1 text-sm text-muted">{text.reviews.step1Text}</p>
            <p className="num mt-3 text-2xl">{formatNumber(s.asked)} <span className="text-sm font-medium tracking-normal text-muted">{text.reviews.asked.toLowerCase()}</span></p>
          </div>
          <Icon name="arrow" className="mx-auto size-6 rotate-90 text-muted md:rotate-0" />
          <div className="grid gap-3">
            <div className="rounded-2xl border border-good/30 bg-good-soft p-4">
              <p className="flex items-center justify-between gap-2 font-semibold text-good">
                <span>{text.reviews.good}</span>
                <span className="num text-xl">{formatNumber(s.toGis)}</span>
              </p>
              <p className="mt-1 text-sm text-ink/85">{text.reviews.goodText}</p>
            </div>
            <div className="rounded-2xl border border-critical/30 bg-critical-soft p-4">
              <p className="flex items-center justify-between gap-2 font-semibold text-critical">
                <span><span aria-hidden="true">⚑ </span>{text.reviews.bad}</span>
                <span className="num text-xl">{formatNumber(s.inside)}</span>
              </p>
              <p className="mt-1 text-sm text-ink/85">{text.reviews.badText}</p>
            </div>
          </div>
        </div>
        <p className="mt-4 text-sm text-muted">
          {text.reviews.noAnswer}: {formatNumber(content.reviews.noAnswer)}
        </p>
      </section>

      {/* ---------- Проверьте сами ---------- */}
      <section aria-labelledby="try-title" className="card p-5 md:p-7">
        <h3 id="try-title" className="text-lg font-bold">{text.reviews.tryTitle}</h3>
        <p className="mt-1 text-sm text-muted">{text.reviews.tryText}</p>
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label={text.reviews.tryTitle}>
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => {
                setLast(n);
                dispatch({ type: "rate", client: text.reviews.tryClient, rating: n, now: Date.now() });
              }}
              aria-label={fill(text.reviews.rate, { n })}
              className={`grid size-12 place-items-center rounded-2xl border text-lg font-bold transition-colors ${last === n ? (n >= 4 ? "border-good bg-good-soft text-good" : "border-critical bg-critical-soft text-critical") : "border-line-strong hover:bg-surface-2"}`}
            >
              {n}★
            </button>
          ))}
        </div>
        {last !== null && (
          <p key={`${last}-${s.asked}`} role="status" className={`rise mt-4 flex items-center gap-2.5 rounded-2xl px-4 py-3 text-sm font-semibold ${last >= 4 ? "bg-good-soft text-good" : "bg-critical-soft text-critical"}`}>
            <Icon name={last >= 4 ? "arrow" : "reviews"} className="size-4.5 shrink-0" />
            {last >= 4 ? text.reviews.resultGood : text.reviews.resultBad}
          </p>
        )}
      </section>

      {/* ---------- Журнал ---------- */}
      <section aria-labelledby="log-title">
        <h3 id="log-title" className="eyebrow mb-3">{text.reviews.log}</h3>
        <ul className="card divide-y divide-line overflow-hidden">
          {state.reviews.slice(0, 10).map((r) => {
            const minutes = r.at && now ? Math.max(0, Math.round((now - r.at) / 60000)) : r.minutesAgo;
            return (
              <li key={r.id} className="rise flex flex-col gap-3 p-4 sm:flex-row sm:items-center md:px-6">
                <div className="min-w-0 flex-1">
                  <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    <Stars n={r.rating} />
                    <span className="font-semibold">{r.client}</span>
                    <span className="text-xs text-muted">{ago(minutes)}</span>
                  </p>
                  {r.text && (
                    <p className="mt-1 text-[14px] text-ink/85">
                      «{r.text}» <span className="chip ml-1 border border-dashed border-line-strong px-2 py-0 text-[10px] text-muted">{text.reviews.example}</span>
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  {r.route === "public" ? (
                    <span className="chip bg-good-soft text-good">{text.reviews.routePublic}</span>
                  ) : r.resolved ? (
                    <span className="chip bg-surface-3 text-muted">✓ {text.reviews.resolved}</span>
                  ) : (
                    <>
                      <span className="chip bg-critical-soft text-critical">⚑ {text.reviews.waiting}</span>
                      <button type="button" onClick={() => dispatch({ type: "resolve", id: r.id })} className="btn-ghost btn-sm">
                        {text.reviews.resolve}
                      </button>
                    </>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
