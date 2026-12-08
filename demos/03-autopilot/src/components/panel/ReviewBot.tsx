"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { studioInfo } from "@/data/demo";
import { ago, channelName, fill, usePanel } from "./store";

type Msg = { from: "bot" | "client"; text: string; button?: string };

/**
 * Бот отзывов: симулятор переписки + журнал.
 * Логика: оценка ≥ порога → ссылка на 2GIS; ниже → закрытая обратная связь владельцу.
 */
export default function ReviewBot() {
  const { state, dispatch } = usePanel();
  const { settings } = state;
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [stage, setStage] = useState<"rate" | "feedback" | "done">("rate");
  const [feedback, setFeedback] = useState("");
  const [eventId, setEventId] = useState("");
  const chatRef = useRef<HTMLDivElement>(null);

  const client = { name: "Камила", master: "Дана" };

  function start() {
    const id = `sim-${Date.now()}`;
    setEventId(id);
    setStage("rate");
    setFeedback("");
    setMsgs([{ from: "bot", text: fill(settings.templates.review, client) }]);
    dispatch({ type: "review", event: { id, client: client.name, rating: 0, minutesAgo: 0, route: "waiting" } });
  }

  // Первое сообщение при открытии
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- запуск симуляции при открытии вкладки
    start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Плавное появление новых сообщений
  useEffect(() => {
    const el = chatRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
    const last = el.querySelector("[data-msg]:last-child");
    if (last && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.fromTo(last, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, ease: "power2.out" });
    }
  }, [msgs]);

  function rate(n: number) {
    const positive = n >= settings.threshold;
    const reply: Msg = positive
      ? { from: "bot", text: settings.templates.positive, button: "Оставить отзыв в 2GIS" }
      : { from: "bot", text: settings.templates.negative };
    setMsgs((m) => [...m, { from: "client", text: "⭐".repeat(n) }, reply]);
    setStage(positive ? "done" : "feedback");
    dispatch({ type: "review", event: { id: eventId, client: client.name, rating: n, minutesAgo: 0, route: positive ? "2gis" : "private" } });
    if (positive) dispatch({ type: "toast", text: "Клиент получил ссылку на 2GIS" });
  }

  function sendFeedback() {
    const text = feedback.trim();
    if (!text) return;
    setMsgs((m) => [...m, { from: "client", text }, { from: "bot", text: "Спасибо, что рассказали. Руководитель свяжется с вами сегодня." }]);
    setStage("done");
    const ev = state.log.find((e) => e.id === eventId);
    dispatch({ type: "review", event: { id: eventId, client: client.name, rating: ev?.rating ?? 1, minutesAgo: 0, route: "private", text } });
    dispatch({ type: "toast", text: `Негативный отзыв ушёл владельцу в ${channelName(settings.channel)}, а не на карты` });
  }

  return (
    <div className="grid gap-4 xl:grid-cols-[380px_1fr]">
      {/* Телефон */}
      <section aria-labelledby="sim-title" className="panel-card p-5">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 id="sim-title" className="text-lg font-semibold tracking-[-0.02em]">Как это видит клиент</h2>
          <button type="button" onClick={start} className="rounded-full border border-line px-3 py-1.5 text-sm font-medium hover:bg-surface-2">Заново</button>
        </div>
        <div className="mx-auto max-w-[340px] rounded-[36px] border-[10px] border-ink bg-ink shadow-xl">
          <div className="flex items-center gap-3 rounded-t-[26px] bg-[var(--chat-head)] px-4 py-3 text-white">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-white/20 text-sm font-bold" aria-hidden="true">Л</span>
            <span className="text-sm leading-tight">
              <span className="block font-semibold">{studioInfo.name}</span>
              <span className="opacity-80">{channelName(settings.channel)} · бот</span>
            </span>
          </div>
          <div ref={chatRef} className="h-[380px] space-y-2 overflow-y-auto bg-[var(--chat-bg)] p-3" aria-live="polite">
            {msgs.map((m, i) => (
              <div key={i} data-msg className={`flex ${m.from === "client" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[85%] rounded-2xl px-3 py-2 text-[13px] leading-snug shadow-sm ${m.from === "client" ? "rounded-br-md bg-[var(--chat-out)]" : "rounded-bl-md bg-white"} text-[#111]`}>
                  {m.text}
                  {m.button && (
                    <a href={studioInfo.gisUrl} target="_blank" rel="noopener noreferrer" className="mt-2 block rounded-xl bg-[#19aa1e] px-3 py-2 text-center text-[13px] font-semibold text-white">
                      {m.button} ↗
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="rounded-b-[26px] bg-white p-3">
            {stage === "rate" && (
              <div className="flex justify-between gap-1" role="group" aria-label="Оценка визита">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button key={n} type="button" onClick={() => rate(n)} className="h-11 flex-1 rounded-xl bg-[#f1f1f4] text-sm font-semibold text-[#111] transition-transform hover:-translate-y-0.5 active:scale-95" aria-label={`${n} из 5`}>
                    {n}⭐
                  </button>
                ))}
              </div>
            )}
            {stage === "feedback" && (
              <form onSubmit={(e) => { e.preventDefault(); sendFeedback(); }} className="flex gap-2">
                <label htmlFor="fb" className="sr-only">Что пошло не так</label>
                <input id="fb" value={feedback} onChange={(e) => setFeedback(e.target.value)} maxLength={300} placeholder="Что пошло не так?" className="min-w-0 flex-1 rounded-xl bg-[#f1f1f4] px-3 text-sm text-[#111] outline-none" />
                <button type="submit" className="rounded-xl bg-[var(--chat-head)] px-4 py-2.5 text-sm font-semibold text-white">→</button>
              </form>
            )}
            {stage === "done" && (
              <button type="button" onClick={start} className="w-full rounded-xl bg-[#f1f1f4] py-2.5 text-sm font-semibold text-[#111]">Показать ещё раз</button>
            )}
          </div>
        </div>
        <p className="mt-4 text-center text-xs text-muted">Попробуйте поставить 5⭐, а потом 2⭐ — увидите разницу.</p>
      </section>

      <div className="space-y-4">
        {/* Схема */}
        <section className="panel-card p-5 md:p-6" aria-labelledby="flow-title">
          <h2 id="flow-title" className="text-lg font-semibold tracking-[-0.02em]">Как работает</h2>
          <ol className="mt-4 grid gap-3 md:grid-cols-3">
            <li className="rounded-2xl bg-surface-2 p-4">
              <span className="text-xs font-semibold text-muted">1 · Через {settings.delayHours} ч после визита</span>
              <p className="mt-1 font-semibold">Бот просит оценить визит</p>
            </li>
            <li className="rounded-2xl bg-[var(--good-soft)] p-4">
              <span className="text-xs font-semibold text-[var(--good)]">✓ Оценка {settings.threshold}–5</span>
              <p className="mt-1 font-semibold">Ссылка на отзыв в 2GIS</p>
            </li>
            <li className="rounded-2xl bg-[var(--critical-soft)] p-4">
              <span className="text-xs font-semibold text-[var(--critical)]">! Оценка 1–{settings.threshold - 1}</span>
              <p className="mt-1 font-semibold">Закрытый отзыв — владельцу</p>
            </li>
          </ol>
        </section>

        {/* Журнал */}
        <section className="panel-card p-5 md:p-6" aria-labelledby="log-title">
          <h2 id="log-title" className="text-lg font-semibold tracking-[-0.02em]">Журнал оценок</h2>
          <ul className="mt-4 divide-y divide-line">
            {state.log.map((e) => (
              <li key={e.id} className="flex flex-wrap items-start justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="font-semibold">
                    {e.client} <span className="font-normal text-muted">· {e.minutesAgo === 0 ? "только что" : ago(e.minutesAgo)}</span>
                  </p>
                  {e.text && <p className="mt-1 max-w-[60ch] text-sm text-muted">«{e.text}»</p>}
                </div>
                <div className="flex items-center gap-2">
                  {e.rating > 0 && <span className="text-sm tabular-nums" aria-label={`Оценка ${e.rating}`}>{"⭐".repeat(e.rating)}</span>}
                  <RouteBadge route={e.route} resolved={e.resolved} />
                  {e.route === "private" && !e.resolved && (
                    <button type="button" onClick={() => { dispatch({ type: "resolve", id: e.id }); dispatch({ type: "toast", text: `Отмечено: вы связались с клиентом ${e.client}` }); }} className="rounded-full border border-line px-3 py-1 text-xs font-semibold hover:bg-surface-2">
                      Связался
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

function RouteBadge({ route, resolved }: { route: "2gis" | "private" | "waiting"; resolved?: boolean }) {
  if (route === "2gis") return <span className="rounded-full bg-[var(--good-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--good)]">✓ В 2GIS</span>;
  if (route === "waiting") return <span className="rounded-full bg-surface-2 px-2.5 py-1 text-xs font-semibold text-muted">… Ждём оценку</span>;
  if (resolved) return <span className="rounded-full bg-surface-2 px-2.5 py-1 text-xs font-semibold text-muted">✓ Решено</span>;
  return <span className="rounded-full bg-[var(--critical-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--critical)]">! Владельцу</span>;
}
