"use client";

import { useEffect, useId, useRef, useState } from "react";
import { market } from "@/config/markets";
import { fill, text } from "@/content";
import type { CatalogItem } from "@/content";
import { formatNumber } from "@/lib/format";
import { useAdmin } from "./store";
import { Hint, Icon, SectionTitle, Switch } from "./ui";

const MIN = 100;
const MAX = 5_000_000;

export default function Prices() {
  const { state } = useAdmin();
  const [q, setQ] = useState("");
  const id = useId();
  const needle = q.trim().toLocaleLowerCase(market.locale);
  const match = (c: CatalogItem) => !needle || c.name.toLocaleLowerCase(market.locale).includes(needle);
  const groups = [
    { id: "services" as const, title: text.prices.services },
    { id: "goods" as const, title: text.prices.goods },
  ].map((g) => ({ ...g, items: state.catalog.filter((c) => c.group === g.id && match(c)) }));
  const stopped = state.catalog.filter((c) => !c.available).length;
  const firstId = groups.flatMap((g) => g.items)[0]?.id;

  return (
    <div className="space-y-4 md:space-y-6">
      <SectionTitle title={text.prices.title}>
        <span className="chip border border-line-strong text-muted">{fill(text.prices.stopCount, { n: stopped })}</span>
      </SectionTitle>
      <p className="max-w-2xl text-muted">{text.prices.text}</p>
      <Hint>{text.tips.prices}</Hint>

      <div className="relative max-w-md">
        <label htmlFor={`${id}-q`} className="sr-only">{text.prices.search}</label>
        <Icon name="search" className="pointer-events-none absolute top-1/2 left-4 size-4.5 -translate-y-1/2 text-muted" />
        <input id={`${id}-q`} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={text.prices.search} className="field pl-11" />
      </div>

      {groups.every((g) => !g.items.length) && <p className="card p-8 text-center text-muted">{text.prices.empty}</p>}

      {groups.map(
        (g) =>
          g.items.length > 0 && (
            <section key={g.id} aria-labelledby={`${id}-${g.id}`}>
              <h3 id={`${id}-${g.id}`} className="eyebrow mb-3">{g.title}</h3>
              <ul className="card divide-y divide-line overflow-hidden">
                {g.items.map((item) => (
                  <Row key={item.id} item={item} hint={item.id === firstId} />
                ))}
              </ul>
            </section>
          ),
      )}
    </div>
  );
}

type Phase = { kind: "idle" } | { kind: "saving" } | { kind: "saved"; s: number };

function Row({ item, hint }: { item: CatalogItem; hint: boolean }) {
  const { dispatch } = useAdmin();
  const id = useId();
  const [draft, setDraft] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const [phase, setPhase] = useState<Phase>({ kind: "idle" });
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const value = draft ?? formatNumber(item.price);
  const dirty = draft !== null && Number(draft.replace(/\D/g, "")) !== item.price;

  /** Имитация сохранения: честная задержка 0,4–0,9 с, затем «Сохранено на сайте за N сек» */
  function save(apply: () => void) {
    timers.current.forEach(clearTimeout);
    const s = Math.round((0.4 + Math.random() * 0.5) * 10) / 10;
    setPhase({ kind: "saving" });
    timers.current = [
      setTimeout(() => {
        apply();
        setPhase({ kind: "saved", s });
      }, s * 1000),
      setTimeout(() => setPhase({ kind: "idle" }), s * 1000 + 3500),
    ];
  }

  function commit() {
    if (!dirty) return setDraft(null);
    const price = Number(draft!.replace(/\D/g, ""));
    if (!Number.isFinite(price) || price < MIN || price > MAX) return setError(true);
    setError(false);
    setDraft(null);
    save(() => dispatch({ type: "price", id: item.id, price, now: Date.now() }));
  }

  return (
    <li className="grid gap-3 p-4 sm:grid-cols-[1fr_auto] sm:items-center md:px-6">
      <div className="min-w-0">
        <p className={`font-semibold leading-snug ${item.available ? "" : "text-muted line-through decoration-1"}`}>{item.name}</p>
        <p className="mt-0.5 text-sm text-muted">
          {item.meta}
          <span aria-hidden="true"> · </span>
          <span className={item.available ? "text-good" : "text-critical"}>{item.available ? text.prices.onSite : text.prices.hidden}</span>
        </p>
        {hint && <Hint className="mt-2">{text.tips.stop}</Hint>}
        <SaveStatus phase={phase} />
      </div>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            commit();
          }}
          className="flex items-center gap-2"
        >
          <label htmlFor={`${id}-p`} className="sr-only">{`${text.prices.price}: ${item.name}`}</label>
          <div className="relative">
            <input
              id={`${id}-p`}
              inputMode="numeric"
              autoComplete="off"
              value={value}
              aria-invalid={error}
              aria-describedby={error ? `${id}-e` : undefined}
              onFocus={(e) => e.target.select()}
              onChange={(e) => {
                const digits = e.target.value.replace(/\D/g, "").slice(0, 7);
                setDraft(digits ? formatNumber(Number(digits)) : "");
                setError(false);
              }}
              onKeyDown={(e) => e.key === "Escape" && (setDraft(null), setError(false))}
              className={`field w-[132px] py-2.5 pr-8 text-right font-semibold tabular-nums ${error ? "border-critical" : ""}`}
            />
            <span aria-hidden="true" className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-muted">₸</span>
          </div>
          {dirty && (
            <button type="submit" className="btn-primary btn-sm">
              {text.prices.save}
            </button>
          )}
        </form>
        <Switch
          size="sm"
          on={item.available}
          label={`${item.name}: ${text.prices.inStock}`}
          onText={text.prices.inStock}
          offText={text.prices.stop}
          onChange={(v) => save(() => dispatch({ type: "available", id: item.id, available: v, now: Date.now() }))}
        />
        {error && <p id={`${id}-e`} className="w-full text-sm text-critical">{text.prices.priceError}</p>}
      </div>
    </li>
  );
}

function SaveStatus({ phase }: { phase: Phase }) {
  return (
    <p aria-live="polite" className="min-h-0">
      {phase.kind === "saving" && <span className="chip mt-2 bg-surface-3 text-muted">{text.prices.saving}</span>}
      {phase.kind === "saved" && (
        <span className="chip rise mt-2 bg-good-soft text-good">
          <Icon name="check" className="size-3.5" />
          {fill(text.prices.saved, { s: phase.s.toLocaleString(market.locale) })}
        </span>
      )}
    </p>
  );
}
