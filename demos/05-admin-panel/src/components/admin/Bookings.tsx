"use client";

import { useState } from "react";
import { text } from "@/content";
import type { Booking, BookingStatus } from "@/content";
import { formatMoney } from "@/lib/format";
import { itemName, useAdmin } from "./store";
import { Hint, Icon, SectionTitle } from "./ui";

type Filter = "all" | BookingStatus;
const FILTERS: Filter[] = ["all", "pending", "confirmed", "cancelled"];

const statusStyle: Record<BookingStatus, { cls: string; mark: string }> = {
  pending: { cls: "bg-warning-soft text-warning", mark: "…" },
  confirmed: { cls: "bg-good-soft text-good", mark: "✓" },
  cancelled: { cls: "bg-critical-soft text-critical", mark: "×" },
};

export default function Bookings({ onAdd }: { onAdd: () => void }) {
  const { state } = useAdmin();
  const [filter, setFilter] = useState<Filter>("all");
  const count = (f: Filter) => (f === "all" ? state.bookings.length : state.bookings.filter((b) => b.status === f).length);
  const list = state.bookings.filter((b) => filter === "all" || b.status === filter);
  const total = state.bookings.filter((b) => b.status !== "cancelled").reduce((s, b) => s + b.total, 0);

  return (
    <div className="space-y-4 md:space-y-6">
      <SectionTitle title={text.bookings.title}>
        <button type="button" onClick={onAdd} className="btn-primary">
          <Icon name="plus" className="size-4" />
          {text.actions.addBooking}
        </button>
      </SectionTitle>
      <Hint>{text.tips.bookings}</Hint>

      <div role="group" aria-label={text.bookings.title} className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:px-0">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={`btn btn-sm shrink-0 border ${filter === f ? "border-transparent bg-ink text-bg" : "border-line-strong text-muted hover:text-ink"}`}
          >
            {text.bookings.filters[f]}
            <span className={`rounded-full px-1.5 text-[11px] tabular-nums ${filter === f ? "bg-bg/15" : "bg-surface-3"}`}>{count(f)}</span>
          </button>
        ))}
      </div>

      {list.length ? (
        <ul className="card divide-y divide-line overflow-hidden">
          {list.map((b, i) => (
            <Row key={b.id} b={b} hint={i === 0} />
          ))}
        </ul>
      ) : (
        <p className="card p-8 text-center text-muted">{text.bookings.empty}</p>
      )}

      <p className="flex items-center justify-between rounded-2xl border border-line px-5 py-4 text-sm">
        <span className="text-muted">{text.bookings.total}</span>
        <span className="num text-xl">{formatMoney(total)}</span>
      </p>
    </div>
  );
}

function Row({ b, hint }: { b: Booking; hint: boolean }) {
  const { state, dispatch } = useAdmin();
  const set = (status: BookingStatus) => dispatch({ type: "status", id: b.id, status });
  const st = statusStyle[b.status];
  return (
    <li className={`rise grid gap-3 p-4 md:grid-cols-[72px_1fr_auto] md:items-center md:gap-5 md:px-6 ${b.status === "cancelled" ? "opacity-70" : ""}`}>
      <div className="flex items-center justify-between md:block">
        <p className="num text-2xl">{b.time}</p>
        <span className={`chip md:hidden ${st.cls}`}>
          <span aria-hidden="true">{st.mark}</span> {text.bookings.status[b.status]}
        </span>
      </div>
      <div className="min-w-0">
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="font-semibold">{b.client}</span>
          <span className="text-sm text-muted tabular-nums">{b.phone}</span>
          {b.kind === "order" && <span className="chip bg-accent-soft text-accent">{text.bookings.order}</span>}
        </p>
        <p className="mt-1 text-[14px] leading-snug text-muted">
          {b.kind === "order" ? b.orderText : `${itemName(state.catalog, b.serviceId)} · ${text.bookings.master} ${b.master}`}
          <span aria-hidden="true"> · </span>
          <span className="text-ink tabular-nums">{formatMoney(b.total)}</span>
          <span aria-hidden="true"> · </span>
          {text.bookings.source[b.source]}
        </p>
        {hint && <Hint className="mt-2">{text.tips.status}</Hint>}
      </div>
      <div className="flex flex-wrap items-center gap-2 md:justify-end">
        <span className={`chip hidden md:inline-flex ${st.cls}`}>
          <span aria-hidden="true">{st.mark}</span> {text.bookings.status[b.status]}
        </span>
        {b.status === "pending" && (
          <>
            <button type="button" onClick={() => set("confirmed")} className="btn btn-sm flex-1 bg-good text-[#10241a] md:flex-none">
              <Icon name="check" className="size-4" />
              {text.bookings.confirm}
            </button>
            <button type="button" onClick={() => set("cancelled")} className="btn-ghost btn-sm flex-1 md:flex-none">
              {text.bookings.cancel}
            </button>
          </>
        )}
        {b.status === "confirmed" && (
          <button type="button" onClick={() => set("cancelled")} className="btn-ghost btn-sm">
            {text.bookings.cancel}
          </button>
        )}
        {b.status === "cancelled" && (
          <button type="button" onClick={() => set("pending")} className="btn-ghost btn-sm">
            <Icon name="undo" className="size-4" />
            {text.bookings.restore}
          </button>
        )}
      </div>
    </li>
  );
}
