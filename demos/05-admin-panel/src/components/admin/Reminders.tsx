"use client";

import { fill, text } from "@/content";
import type { Channel } from "@/content";
import { content } from "@/content";
import { formatMoney, formatNumber } from "@/lib/format";
import { channelName, itemById, useAdmin } from "./store";
import { Hint, Icon, SectionTitle, Segmented, Switch } from "./ui";

export default function Reminders() {
  const { state, dispatch } = useAdmin();
  const r = state.reminders;
  const due = r.clients.filter((c) => !c.sent);
  const sample = due[0] ?? r.clients[0];
  const sampleService = itemById(state.catalog, sample.serviceId);
  const message = fill(content.reminders.template, {
    name: sample.client.split(" ")[0],
    business: state.business.name,
    service: sampleService?.name ?? "",
    days: sample.daysAgo,
  });
  const steps = [
    { t: text.reminders.step1, d: text.reminders.step1Text, icon: "bookings" },
    { t: text.reminders.step2, d: text.reminders.step2Text, icon: "reminders" },
    { t: text.reminders.step3, d: text.reminders.step3Text, icon: "chat" },
  ];

  return (
    <div className="space-y-4 md:space-y-6">
      <SectionTitle title={text.reminders.title} />
      <Hint>{text.tips.reminders}</Hint>

      <section aria-labelledby="rem-how" className="card p-5 md:p-7">
        <h3 id="rem-how" className="eyebrow">{text.reminders.how}</h3>
        <ol className="mt-5 grid gap-3 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.t} className="relative rounded-2xl border border-line bg-surface-2 p-4">
              <span className="num text-sm text-accent">0{i + 1}</span>
              <p className="mt-1 flex items-center gap-2 font-semibold"><Icon name={s.icon} className="size-4.5 text-accent" />{s.t}</p>
              <p className="mt-1 text-sm text-muted">{s.d}</p>
            </li>
          ))}
        </ol>

        <div className="mt-5 flex flex-col gap-4 rounded-2xl border border-line p-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-semibold">{text.reminders.auto}</p>
            <p className="text-sm text-muted">{r.auto ? text.reminders.autoOn : text.reminders.autoOff}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Segmented<Channel>
              label={text.reminders.channel}
              value={r.channel}
              onChange={(c) => dispatch({ type: "remindChannel", channel: c })}
              options={[
                { id: "whatsapp", label: "WhatsApp" },
                { id: "telegram", label: "Telegram" },
              ]}
            />
            <Switch on={r.auto} onChange={(v) => dispatch({ type: "auto", on: v })} label={text.reminders.auto} />
          </div>
        </div>
      </section>

      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
        <li className="card p-5">
          <p className="text-sm text-muted">{text.reminders.sent}</p>
          <p className="num mt-2 text-3xl">{formatNumber(r.sent)}</p>
        </li>
        <li className="card p-5">
          <p className="text-sm text-muted">{text.reminders.returned}</p>
          <p className="num mt-2 text-3xl">{formatNumber(state.returned)}</p>
        </li>
        <li className="card col-span-2 p-5 md:col-span-1">
          <p className="text-sm text-muted">{text.reminders.returnedRevenue}</p>
          <p className="num mt-2 text-3xl text-good">+{formatMoney(state.returnedRevenue)}</p>
        </li>
      </ul>

      <div className="grid gap-4 md:gap-6 xl:grid-cols-[1.4fr_1fr]">
        <section aria-labelledby="rem-due" className="card overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 p-5 md:px-6">
            <h3 id="rem-due" className="text-lg font-bold">{text.reminders.due}</h3>
            <button type="button" disabled={!due.length} onClick={() => dispatch({ type: "remind", ids: due.map((c) => c.id) })} className="btn-primary btn-sm">
              {due.length ? text.reminders.remindAll : text.reminders.allSent}
            </button>
          </div>
          <ul className="divide-y divide-line border-t border-line">
            {r.clients.map((c) => {
              const service = itemById(state.catalog, c.serviceId);
              return (
                <li key={c.id} className="flex items-center gap-3 px-5 py-3.5 md:px-6">
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">{c.client}</p>
                    <p className="text-sm text-muted">
                      {service?.name} · {fill(text.reminders.daysAgo, { n: c.daysAgo })} · {fill(text.reminders.cycle, { n: service?.cycleDays ?? 30 })}
                    </p>
                  </div>
                  {c.sent ? (
                    <span className="chip bg-good-soft text-good">✓ {text.reminders.sentLabel}</span>
                  ) : (
                    <button type="button" onClick={() => dispatch({ type: "remind", ids: [c.id] })} className="btn-ghost btn-sm">
                      {text.reminders.remind}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </section>

        <section aria-labelledby="rem-preview" className="card p-5 md:p-6">
          <h3 id="rem-preview" className="text-lg font-bold">{text.reminders.preview}</h3>
          <div className="mt-4 rounded-2xl bg-[var(--chat-bg)] p-4">
            <p className="text-xs font-semibold text-muted">{channelName(r.channel)} · {state.business.name}</p>
            <p className="mt-3 max-w-[92%] rounded-2xl rounded-tl-md bg-[var(--chat-out)] px-4 py-3 text-[14px] leading-relaxed">{message}</p>
          </div>
        </section>
      </div>
    </div>
  );
}
