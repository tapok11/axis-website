"use client";

import { content, text } from "@/content";
import { dayKey, hm, longDay } from "@/lib/format";
import { type Booking, baseBusy, gridOfDay, serviceById } from "@/lib/schedule";
import type { Ev } from "./engine";

const T = text.stage;
const ROW = 17; // высота получасовой ячейки, px
const DAYS = Array.from({ length: 7 }, (_, i) => i);

interface Props {
  bookings: Booking[];
  events: Ev[];
  day: string;
  onDay: (d: string) => void;
  canRemind: boolean;
  onRemind: () => void;
  busy: boolean;
}

/** Экран владельца: журнал мастеров на день, действия бота, кнопка «перемотать к напоминанию» */
export default function Owner({ bookings, events, day, onDay, canRemind, onRemind, busy }: Props) {
  const grid = gridOfDay();
  const open = content.business.open * 60;
  const idx = DAYS.findIndex((i) => dayKey(i) === day);
  const viaBot = bookings.filter((b) => b.status !== "cancelled").length;
  const dayBookings = bookings.filter((b) => b.day === day && b.status !== "cancelled");

  return (
    <section aria-labelledby="owner-title" className="card flex min-w-0 flex-col gap-5 p-4 md:p-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 id="owner-title" className="h-display text-xl">{T.ownerTitle}</h3>
          <p className="mt-1 flex items-center gap-2 text-xs text-muted">
            <span aria-hidden="true" className="live-dot size-2 rounded-full bg-good" />
            {T.ownerLive}
          </p>
        </div>
        <div className="flex items-center gap-1 rounded-full border border-line p-1">
          <button type="button" aria-label={T.dayPrev} disabled={idx <= 0} onClick={() => onDay(dayKey(idx - 1))} className="grid size-9 place-items-center rounded-full hover:bg-surface-2 disabled:opacity-30">‹</button>
          <span className="min-w-[150px] text-center text-sm font-medium first-letter:uppercase" aria-live="polite">{longDay(day)}</span>
          <button type="button" aria-label={T.dayNext} disabled={idx >= DAYS.length - 1} onClick={() => onDay(dayKey(idx + 1))} className="grid size-9 place-items-center rounded-full hover:bg-surface-2 disabled:opacity-30">›</button>
        </div>
      </header>

      <dl className="grid grid-cols-3 gap-2">
        {[
          [T.stats.answer, T.stats.answerValue],
          [T.stats.bookings, String(viaBot)],
          [T.stats.admin, T.stats.adminValue],
        ].map(([k, v]) => (
          <div key={k} className="min-w-0 rounded-2xl bg-surface-2 p-2.5 sm:p-3">
            <dt className="text-[10.5px] leading-tight break-words text-muted sm:text-[11px]">{k}</dt>
            <dd className="num mt-1 text-base whitespace-nowrap sm:text-xl">{v}</dd>
          </div>
        ))}
      </dl>

      {/* Журнал: колонки — мастера, строки — полчаса */}
      <div className="overflow-x-auto rounded-2xl border border-line">
        <div className="grid min-w-[440px] grid-cols-[44px_repeat(4,1fr)]">
          <div className="border-b border-line bg-surface-2" />
          {content.masters.map((m) => (
            <div key={m.id} className="border-b border-l border-line bg-surface-2 px-2 py-2 text-xs">
              <p className="font-semibold">{m.name}</p>
              <p className="truncate text-[10.5px] text-muted">{m.role}</p>
            </div>
          ))}
          <div className="relative" style={{ height: grid.length * ROW }}>
            {grid.map((t, i) =>
              t % 60 === 0 ? (
                <span key={t} className="absolute right-1.5 -translate-y-1/2 text-[10px] text-muted tabular-nums" style={{ top: i * ROW || 7 }}>
                  {hm(t)}
                </span>
              ) : null,
            )}
          </div>
          {content.masters.map((m) => (
            <div key={m.id} className="relative border-l border-line" style={{ height: grid.length * ROW }}>
              {grid.map((t, i) => (
                <div key={t} className={`absolute inset-x-0 ${t % 60 === 0 ? "border-t border-line" : ""}`} style={{ top: i * ROW, height: ROW }}>
                  {baseBusy(m.id, day, t) && <span className="busy absolute inset-x-1 inset-y-px rounded-[5px]" title={T.busy} />}
                </div>
              ))}
              {dayBookings
                .filter((b) => b.masterId === m.id)
                .map((b) => (
                  <div
                    key={b.id}
                    className="booking-in absolute inset-x-1 overflow-hidden rounded-lg bg-accent px-1.5 py-1 text-[10.5px] leading-tight text-accent-ink shadow-[0_8px_20px_-8px_var(--accent)]"
                    style={{ top: ((b.start - open) / content.business.step) * ROW + 1, height: (b.minutes / content.business.step) * ROW - 2 }}
                  >
                    <p className="font-bold">{hm(b.start)} {b.name}</p>
                    <p className="truncate">{serviceById(b.serviceId).title}</p>
                    <p className="truncate opacity-75">
                      {T.fromBot} · {b.status === "confirmed" ? T.statusConfirmed : T.statusNew}
                    </p>
                  </div>
                ))}
            </div>
          ))}
        </div>
      </div>

      <div>
        <button type="button" onClick={onRemind} disabled={!canRemind || busy} className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-45 disabled:shadow-none">
          ⏩ {T.remind}
        </button>
        <p className="mt-2 text-center text-xs text-muted">{canRemind ? T.remindHint : T.remindNone}</p>
      </div>

      <div>
        <h4 className="eyebrow">{T.feedTitle}</h4>
        {events.length ? (
          <ul className="mt-3 space-y-2" aria-live="polite">
            {events.slice(0, 6).map((e) => (
              <li key={e.id} className="msg-in flex gap-3 rounded-2xl bg-surface-2 px-3 py-2.5 text-sm">
                <span aria-hidden="true" className={`mt-1.5 size-2 shrink-0 rounded-full ${e.tone === "good" ? "bg-good" : e.tone === "warn" ? "bg-warning" : "bg-muted"}`} />
                <span className="flex-1 leading-snug">{e.text}</span>
                <span className="text-xs text-muted tabular-nums">{e.time}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-sm text-muted">{T.feedEmpty}</p>
        )}
      </div>
    </section>
  );
}
