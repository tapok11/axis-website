"use client";

import { market } from "@/config/markets";
import { content, fill, text } from "@/content";
import type { FeedKind } from "@/content";
import { formatMoney, formatNumber, localHour, longDate } from "@/lib/format";
import Chart from "./Chart";
import { channelName, itemName, useAdmin } from "./store";
import { Hint, Icon, useNow } from "./ui";

function greeting(hour: number) {
  if (hour < 5) return text.greeting.night;
  if (hour < 12) return text.greeting.morning;
  if (hour < 18) return text.greeting.day;
  return text.greeting.evening;
}

export default function Overview({ go, onAdd }: { go: (id: string) => void; onAdd: () => void }) {
  const { state } = useAdmin();
  const now = useNow();

  return (
    <div className="space-y-4 md:space-y-6">
      {/* ---------- Верхняя панель ---------- */}
      <section aria-label={state.business.name} className="card relative overflow-hidden p-5 md:p-7">
        <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-16 size-72 rounded-full bg-accent/10 blur-3xl" />
        <div className="relative flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm text-muted first-letter:uppercase">{now ? longDate(new Date(now)) : " "}</p>
            <h2 className="h-display mt-2 text-[28px] md:text-4xl">
              {now ? greeting(localHour(new Date(now))) : text.greeting.day}, {state.business.owner}
              <span className="text-muted"> · {state.business.name}</span>
            </h2>
            <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-good-soft px-3 py-1.5 text-[13px] font-semibold text-good">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-good opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex size-2 rounded-full bg-good" />
              </span>
              {fill(text.notifyStatus, { channel: channelName(state.notify) })}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:flex">
            <button type="button" onClick={onAdd} className="btn-primary">
              <Icon name="plus" className="size-4" />
              {text.actions.addBooking}
            </button>
            <button type="button" onClick={() => go("prices")} className="btn-ghost">
              <Icon name="edit" className="size-4" />
              {text.actions.editPrices}
            </button>
          </div>
        </div>
      </section>

      {/* ---------- KPI ---------- */}
      <div>
        <Hint className="mb-3">{text.tips.kpi}</Hint>
        <Kpis go={go} />
      </div>

      <div className="grid gap-4 md:gap-6 xl:grid-cols-[1.6fr_1fr]">
        <Chart />
        <Feed />
      </div>

      <Upcoming go={go} />
    </div>
  );
}

function Kpis({ go }: { go: (id: string) => void }) {
  const { state } = useAdmin();
  const today = state.bookings.filter((b) => b.kind === "booking");
  const confirmed = today.filter((b) => b.status === "confirmed").length;
  const pending = today.filter((b) => b.status === "pending").length;
  const spark = content.daily.revenue.slice(0, -1);
  const max = Math.max(...spark);
  const min = Math.min(...spark);
  const points = spark.map((v, i) => `${(i / (spark.length - 1)) * 100},${36 - ((v - min) / (max - min)) * 32}`).join(" ");

  return (
    <ul className="grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-4">
      <li className="card col-span-2 flex flex-col p-5 xl:col-span-1">
        <p className="text-sm text-muted">{text.overview.revenue}</p>
        <p className="num mt-2 text-[32px] leading-none">{formatMoney(content.month.revenue)}</p>
        <p className="mt-2 text-[13px] font-semibold text-good">↑ {fill(text.overview.revenueDelta, { n: content.month.growth })}</p>
        <svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true" className="mt-auto h-12 w-full pt-3">
          <defs>
            <linearGradient id="spark" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="var(--chart)" stopOpacity="0.35" />
              <stop offset="1" stopColor="var(--chart)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <polygon points={`0,40 ${points} 100,40`} fill="url(#spark)" />
          <polyline points={points} fill="none" stroke="var(--accent)" strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
        </svg>
      </li>
      <li className="card p-5">
        <button type="button" onClick={() => go("bookings")} className="block w-full text-left">
          <p className="text-sm text-muted">{text.overview.today}</p>
          <p className="num mt-2 text-[32px] leading-none">{confirmed + pending}</p>
          <p className="mt-2 text-[13px] leading-snug">{fill(text.overview.todayDetail, { confirmed, pending })}</p>
          <p className="mt-1 text-[13px] text-muted">{fill(text.overview.freeWindows, { n: state.freeWindows })}</p>
        </button>
      </li>
      <li className="card p-5">
        <button type="button" onClick={() => go("reviews")} className="block w-full text-left">
          <p className="text-sm text-muted">{text.overview.rating}</p>
          <p className="num mt-2 text-[32px] leading-none">
            {content.reviews.rating.toLocaleString("ru")} <span className="text-accent">★</span>
          </p>
          <p className="mt-2 text-[13px] font-semibold text-good">{fill(text.overview.ratingDetail, { n: state.reviewStats.newIn2gis })}</p>
          <p className="mt-1 text-[13px] leading-snug text-muted">{fill(text.overview.intercepted, { n: state.reviewStats.intercepted })}</p>
        </button>
      </li>
      <li className="card col-span-2 p-5 xl:col-span-1">
        <button type="button" onClick={() => go("reminders")} className="block w-full text-left">
          <p className="text-sm text-muted">{text.overview.returns}</p>
          <p className="num mt-2 text-[32px] leading-none">{formatNumber(state.returned)}</p>
          <p className="mt-2 text-[13px] leading-snug">{text.overview.returnsDetail}</p>
          <p className="mt-1 text-[13px] font-semibold text-good">+{formatMoney(state.returnedRevenue)}</p>
        </button>
      </li>
    </ul>
  );
}

const feedIcon: Record<FeedKind, { icon: string; cls: string }> = {
  booking: { icon: "bookings", cls: "bg-accent-soft text-accent" },
  order: { icon: "prices", cls: "bg-accent-soft text-accent" },
  "review-good": { icon: "reviews", cls: "bg-good-soft text-good" },
  "review-bad": { icon: "reviews", cls: "bg-critical-soft text-critical" },
  return: { icon: "reminders", cls: "bg-good-soft text-good" },
  price: { icon: "edit", cls: "bg-surface-3 text-ink" },
  system: { icon: "spark", cls: "bg-surface-3 text-ink" },
};

function Feed() {
  const { state } = useAdmin();
  return (
    <section aria-labelledby="feed-title" className="card flex flex-col p-5 md:p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 id="feed-title" className="text-lg font-bold tracking-[-0.02em]">{text.overview.feedTitle}</h2>
        <span className="chip bg-good-soft text-good">
          <span className="size-1.5 animate-pulse rounded-full bg-good motion-reduce:animate-none" />
          {text.overview.feedLive}
        </span>
      </div>
      <Hint className="mt-3">{text.tips.feed}</Hint>
      <ol className="mt-4 space-y-1" aria-live="polite">
        {state.feed.slice(0, 7).map((f) => (
          <li key={f.id} className="rise flex gap-3 rounded-2xl px-1 py-2">
            <span aria-hidden="true" className={`grid size-8 shrink-0 place-items-center rounded-xl ${feedIcon[f.kind].cls}`}>
              <Icon name={feedIcon[f.kind].icon} className="size-4" />
            </span>
            <span className="min-w-0 flex-1 text-[14px] leading-snug">
              {f.text}
              <span className="mt-0.5 block text-xs text-muted tabular-nums">{f.time}</span>
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Upcoming({ go }: { go: (id: string) => void }) {
  const { state } = useAdmin();
  const now = useNow();
  const hm = now ? new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: market.timeZone }).format(new Date(now)) : "00:00";
  const list = state.bookings.filter((b) => b.status !== "cancelled" && b.time >= hm).slice(0, 4);
  const show = list.length ? list : state.bookings.filter((b) => b.status !== "cancelled").slice(-3);
  return (
    <section aria-labelledby="next-title" className="card p-5 md:p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 id="next-title" className="text-lg font-bold tracking-[-0.02em]">{text.overview.next}</h2>
        <button type="button" onClick={() => go("bookings")} className="btn-ghost btn-sm">
          {text.overview.allBookings} <Icon name="arrow" className="size-4" />
        </button>
      </div>
      <ul className="mt-4 grid gap-2 md:grid-cols-2">
        {show.map((b) => (
          <li key={b.id} className="flex min-w-0 items-center gap-3 rounded-2xl border border-line bg-surface-2 px-4 py-3">
            <span className="num text-lg">{b.time}</span>
            <span className="min-w-0 flex-1 text-[14px] leading-snug">
              <span className="block font-semibold">{b.client}</span>
              <span className="block truncate text-muted">{b.kind === "order" ? b.orderText : `${itemName(state.catalog, b.serviceId)} · ${b.master}`}</span>
            </span>
            <span className={`chip ${b.status === "confirmed" ? "bg-good-soft text-good" : "bg-warning-soft text-warning"}`}>
              {b.status === "confirmed" ? "✓" : "…"} {text.bookings.status[b.status]}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
