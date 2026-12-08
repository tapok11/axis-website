"use client";

import { useMemo, useRef, useState } from "react";
import { studioInfo, type Client } from "@/data/demo";
import { channelName, clientStatus, fill, serviceName, usePanel, type ClientStatus } from "./store";

const FILTERS: { id: "all" | ClientStatus; label: string }[] = [
  { id: "due", label: "Пора напомнить" },
  { id: "soon", label: "Скоро" },
  { id: "reminded", label: "Напомнено" },
  { id: "all", label: "Все" },
];

const STATUS_TEXT: Record<ClientStatus, string> = {
  due: "Пора напомнить",
  soon: "Скоро",
  ok: "Рано",
  reminded: "Напомнено",
};

/** База возврата: кому пора повторить услугу, с персональным напоминанием. */
export default function Returns() {
  const { state, dispatch } = usePanel();
  const { settings } = state;
  const [filter, setFilter] = useState<"all" | ClientStatus>("due");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const previewRef = useRef<HTMLElement>(null);

  const withStatus = useMemo(
    () =>
      state.clients
        .map((c) => ({ ...c, status: clientStatus(c, settings.cycles) }))
        .sort((a, b) => overdue(b, settings.cycles) - overdue(a, settings.cycles)),
    [state.clients, settings.cycles],
  );

  const counts = useMemo(() => {
    const r: Record<string, number> = { all: withStatus.length };
    for (const c of withStatus) r[c.status] = (r[c.status] ?? 0) + 1;
    return r;
  }, [withStatus]);

  const q = query.trim().toLowerCase();
  const list = withStatus.filter(
    (c) => (filter === "all" || c.status === filter) && (!q || c.name.toLowerCase().includes(q) || c.phoneTail.includes(q)),
  );
  const due = withStatus.filter((c) => c.status === "due");
  const selected = withStatus.find((c) => c.id === selectedId) ?? list[0] ?? null;

  function message(c: Client) {
    return fill(settings.templates.reminder, {
      name: c.name.split(" ")[0],
      service: serviceName(c.serviceId).toLowerCase(),
      days: c.daysAgo,
      master: c.master,
      link: studioInfo.bookingUrl,
    });
  }

  function remind(ids: string[]) {
    if (!ids.length) return;
    dispatch({ type: "remind", ids });
    const who = ids.length === 1 ? state.clients.find((c) => c.id === ids[0])?.name : `${ids.length} клиентам`;
    dispatch({ type: "toast", text: `Напоминание отправлено в ${channelName(settings.channel)}: ${who}` });
  }

  return (
    <div className="grid gap-4 xl:grid-cols-[1.5fr_1fr]">
      <section className="panel-card p-5 md:p-6" aria-labelledby="base-title">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="base-title" className="text-lg font-semibold tracking-[-0.02em]">База клиентов</h2>
            <p className="text-sm text-muted">Срок считается по услуге: маникюр раз в {settings.cycles.manicure} дн., окрашивание раз в {settings.cycles.color} дн.</p>
          </div>
          <button type="button" className="btn-primary min-h-11 px-5 text-sm" disabled={!due.length} onClick={() => {
              remind(due.map((c) => c.id));
              setFilter("reminded");
            }}>
            {due.length ? `Напомнить всем (${due.length})` : "Все напомнены ✓"}
          </button>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <div role="group" aria-label="Фильтр по статусу" className="flex flex-wrap gap-1.5">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${filter === f.id ? "bg-ink text-bg" : "bg-surface-2 text-ink hover:bg-accent-soft"}`}
              >
                {f.label} <span className="opacity-60">{counts[f.id] ?? 0}</span>
              </button>
            ))}
          </div>
          <label className="ml-auto w-full sm:w-56">
            <span className="sr-only">Поиск по имени или номеру</span>
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Поиск: имя или 2 цифры" className="field py-2.5 text-sm" />
          </label>
        </div>

        <ul className="mt-4 divide-y divide-line" aria-label="Клиенты">
          {list.length === 0 && <li className="py-10 text-center text-sm text-muted">Никого не нашли. Попробуйте другой фильтр.</li>}
          {list.map((c) => {
            const cycle = settings.cycles[c.serviceId];
            const pct = Math.min(100, Math.round((c.daysAgo / cycle) * 100));
            const active = selected?.id === c.id;
            return (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedId(c.id);
                    // На телефоне превью ниже списка: прокручиваем к нему
                    if (window.matchMedia("(max-width: 1279px)").matches) {
                      previewRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }
                  }}
                  aria-current={active ? "true" : undefined}
                  className={`grid w-full grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 rounded-2xl px-3 py-3 text-left transition-colors sm:grid-cols-[1.2fr_1fr_auto] ${active ? "bg-accent-soft" : "hover:bg-surface-2"}`}
                >
                  <span>
                    <span className="block font-semibold">{c.name}</span>
                    <span className="text-sm text-muted">
                      {serviceName(c.serviceId)} · {c.master} · ···{c.phoneTail}
                    </span>
                  </span>
                  <span className="order-3 col-span-2 sm:order-none sm:col-span-1">
                    <span className="flex justify-between text-xs text-muted">
                      <span>{c.daysAgo} дн. назад</span>
                      <span>цикл {cycle}</span>
                    </span>
                    <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-surface-2" aria-hidden="true">
                      <span className="block h-full rounded-full" style={{ width: `${pct}%`, background: c.status === "due" ? "var(--warning)" : "var(--chart)" }} />
                    </span>
                  </span>
                  <StatusBadge status={c.status} />
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <section ref={previewRef} className="panel-card h-fit scroll-mt-32 p-5 md:p-6 xl:sticky xl:top-24" aria-labelledby="preview-title">
        <h2 id="preview-title" className="text-lg font-semibold tracking-[-0.02em]">Напоминание</h2>
        {selected ? (
          <>
            <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-2xl bg-surface-2 p-3">
                <dt className="text-muted">Визитов</dt>
                <dd className="text-xl font-semibold">{selected.visits}</dd>
              </div>
              <div className="rounded-2xl bg-surface-2 p-3">
                <dt className="text-muted">Последняя оценка</dt>
                <dd className="text-xl font-semibold">{selected.rating ? `${selected.rating} ★` : "—"}</dd>
              </div>
            </dl>
            <p className="mt-4 text-sm text-muted">Сообщение в {channelName(settings.channel)}, подставлено автоматически:</p>
            <div className="mt-2 rounded-2xl rounded-bl-md bg-[var(--chat-bg)] p-4 text-[14px] leading-relaxed text-[#111]">
              {message(selected)}
            </div>
            <button
              type="button"
              className="btn-primary mt-4 w-full"
              disabled={selected.status === "reminded"}
              onClick={() => remind([selected.id])}
            >
              {selected.status === "reminded" ? "Уже отправлено ✓" : "Отправить напоминание"}
            </button>
            <p className="mt-3 text-xs text-muted">
              В рабочей версии Автопилот отправляет такие сообщения сам каждое утро в 10:00. Кнопка нужна, чтобы отправить вручную.
            </p>
          </>
        ) : (
          <p className="mt-4 text-sm text-muted">Выберите клиента в списке.</p>
        )}
      </section>
    </div>
  );
}

function overdue(c: Client, cycles: Record<string, number>) {
  return c.reminded ? -1000 : c.daysAgo - (cycles[c.serviceId] ?? 30);
}

function StatusBadge({ status }: { status: ClientStatus }) {
  const style: Record<ClientStatus, string> = {
    due: "bg-[var(--warning-soft)] text-[var(--warning-ink)]",
    soon: "bg-surface-2 text-ink",
    ok: "bg-surface-2 text-muted",
    reminded: "bg-[var(--good-soft)] text-[var(--good)]",
  };
  const icon: Record<ClientStatus, string> = { due: "!", soon: "◷", ok: "·", reminded: "✓" };
  return (
    <span className={`justify-self-end whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${style[status]}`}>
      <span aria-hidden="true">{icon[status]} </span>
      {STATUS_TEXT[status]}
    </span>
  );
}
