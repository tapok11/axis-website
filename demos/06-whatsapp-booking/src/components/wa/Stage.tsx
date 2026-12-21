"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { text } from "@/content";
import Chat from "./Chat";
import { type ChatState, type Input, type Msg, append, greeting, initialState, step } from "./engine";
import Owner from "./Owner";

const T = text.stage;
const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Чат клиента + журнал владельца на одном состоянии */
export default function Stage() {
  const [state, setState] = useState<ChatState | null>(null);
  const [typing, setTyping] = useState(false);
  const timers = useRef<number[]>([]);

  /** Показываем ответы бота по одному, с «печатает…» */
  const deliver = useCallback((bot: Msg[]) => {
    if (!bot.length) return;
    setTyping(true);
    let t = 0;
    bot.forEach((m, i) => {
      t += reduced() ? 150 : Math.min(1100, 450 + m.text.length * 4);
      timers.current.push(
        window.setTimeout(() => {
          setState((s) => (s ? append(s, m) : s));
          if (i === bot.length - 1) setTyping(false);
        }, t),
      );
    });
  }, []);

  const start = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    const r = greeting(initialState());
    setState({ ...r.state, msgs: [] });
    deliver(r.bot);
  }, [deliver]);

  useEffect(() => {
    const id = window.setTimeout(start, 300);
    const list = timers.current;
    return () => {
      clearTimeout(id);
      list.forEach(clearTimeout);
    };
  }, [start]);

  const act = (input: Input) => {
    if (!state || typing) return;
    const r = step(state, input);
    setState(r.state);
    deliver(r.bot);
  };

  const canRemind = !!state?.bookings.some((b) => b.status !== "cancelled");

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[400px_1fr] lg:gap-10">
      <div className="min-w-0 lg:sticky lg:top-6">
        <Chat
          msgs={state?.msgs ?? []}
          live={state?.live ?? 0}
          typing={typing || !state}
          onPick={(opt) => act({ kind: "opt", opt })}
          onText={(t) => act({ kind: "text", text: t })}
          onRestart={start}
        />
        <p className="mt-4 flex gap-2.5 text-sm leading-relaxed text-muted">
          <span aria-hidden="true" className="shrink-0 text-accent">↳</span>
          <span>{T.scenario}</span>
        </p>
      </div>
      {state && (
        <Owner
          bookings={state.bookings}
          events={state.events}
          day={state.focusDay}
          onDay={(d) => setState((s) => (s ? { ...s, focusDay: d } : s))}
          canRemind={canRemind}
          onRemind={() => act({ kind: "remind" })}
          busy={typing}
        />
      )}
    </div>
  );
}
