"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { content, text } from "@/content";
import type { Msg, Opt } from "./engine";

const T = text.stage;

/** Поддержка *жирного* как в WhatsApp */
function rich(s: string) {
  return s.split(/(\*[^*\n]+\*)/g).map((part, i) =>
    part.startsWith("*") && part.endsWith("*") ? <strong key={i} className="font-semibold">{part.slice(1, -1)}</strong> : <Fragment key={i}>{part}</Fragment>,
  );
}

interface Props {
  msgs: Msg[];
  live: number;
  typing: boolean;
  onPick: (o: Opt) => void;
  onText: (t: string) => void;
  onRestart: () => void;
}

/** Телефон клиента: переписка в стиле WhatsApp с кнопками и списками */
export default function Chat({ msgs, live, typing, onPick, onText, onRestart }: Props) {
  const scroller = useRef<HTMLDivElement>(null);
  const [sheet, setSheet] = useState<Msg | null>(null);
  const [draft, setDraft] = useState("");

  // Прокручиваем только ленту чата, а не всю страницу
  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [msgs.length, typing]);

  // Esc закрывает список
  useEffect(() => {
    if (!sheet) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSheet(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sheet]);

  const send = () => {
    if (!draft.trim() || typing) return;
    onText(draft);
    setDraft("");
  };
  const pick = (o: Opt) => {
    setSheet(null);
    onPick(o);
  };

  return (
    <section aria-label={T.phoneLabel} className="phone relative mx-auto flex h-[min(680px,82dvh)] min-h-[540px] w-full max-w-[400px] flex-col overflow-hidden">
      {/* Шапка чата */}
      <header className="flex items-center gap-3 bg-[var(--wa-head)] px-4 pt-4 pb-3">
        <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-accent text-lg font-bold text-accent-ink">
          {content.business.initials}
        </span>
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-1.5 truncate text-[15px] font-semibold">
            {content.business.name}
            <span aria-label="подтверждённый бизнес" className="grid size-4 place-items-center rounded-full bg-[var(--wa-green)] text-[9px] text-[#06281c]">✓</span>
          </p>
          <p className="truncate text-xs text-muted" aria-live="polite">{typing ? T.typing : content.business.status}</p>
        </div>
        <button type="button" onClick={onRestart} className="rounded-full px-2.5 py-1.5 text-xs text-muted transition-colors hover:bg-white/5 hover:text-ink">
          ↺ <span className="sr-only sm:not-sr-only">{T.restart}</span>
        </button>
      </header>

      {/* Лента */}
      <div ref={scroller} className="chat-bg flex-1 space-y-2 overflow-y-auto overscroll-contain px-3 py-4" role="log" aria-live="polite" aria-relevant="additions">
        {msgs.map((m) => {
          const mine = m.from === "me";
          const active = m.id === live && !typing;
          return (
            <div key={m.id} className={`msg-in flex flex-col ${mine ? "items-end" : "items-start"}`}>
              <div className={`max-w-[86%] rounded-2xl px-3 pt-2 pb-1.5 text-[14.5px] leading-snug shadow-sm ${mine ? "rounded-tr-md bg-[var(--chat-out)]" : "rounded-tl-md bg-[var(--wa-in)]"}`}>
                {m.template && <p className="mb-1 text-[10px] font-semibold tracking-[0.1em] text-[var(--wa-green)] uppercase">{T.template}</p>}
                <p className="whitespace-pre-line break-words">{rich(m.text)}</p>
                <p className="mt-0.5 text-right text-[10.5px] text-muted">
                  {m.time}
                  {mine && <span aria-hidden="true" className="ml-1 text-[var(--wa-tick)]">✓✓</span>}
                </p>
                {m.link && (
                  <a href={m.link.url} target="_blank" rel="noopener noreferrer" className="-mx-3 mt-1 flex items-center justify-center gap-1.5 border-t border-white/10 py-2 text-[14px] font-medium text-[var(--wa-green)]">
                    ↗ {m.link.title}
                  </a>
                )}
                {m.list && (
                  <button
                    type="button"
                    disabled={!active}
                    onClick={() => setSheet(m)}
                    className="-mx-3 mt-1 flex w-[calc(100%+1.5rem)] items-center justify-center gap-2 border-t border-white/10 py-2 text-[14px] font-medium text-[var(--wa-green)] disabled:text-muted/60"
                  >
                    <span aria-hidden="true">☰</span> {m.list.button}
                  </button>
                )}
              </div>
              {m.buttons && (
                <div className="mt-1 grid w-[86%] gap-1">
                  {m.buttons.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      disabled={!active}
                      onClick={() => pick(b)}
                      className="rounded-xl bg-[var(--wa-in)] py-2 text-[14px] font-medium text-[var(--wa-green)] shadow-sm transition-[transform,opacity] active:scale-[0.98] disabled:opacity-45"
                    >
                      {b.title}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
        {typing && (
          <div className="msg-in flex">
            <span className="flex gap-1 rounded-2xl rounded-tl-md bg-[var(--wa-in)] px-3.5 py-3" aria-label={T.typing}>
              {[0, 1, 2].map((i) => (
                <span key={i} className="typing-dot size-1.5 rounded-full bg-muted" style={{ animationDelay: `${i * 0.15}s` }} />
              ))}
            </span>
          </div>
        )}
      </div>

      {/* Поле ввода */}
      <form
        className="flex items-center gap-2 bg-[var(--wa-head)] px-3 py-2.5"
        onSubmit={(e) => {
          e.preventDefault();
          send();
        }}
      >
        <label className="sr-only" htmlFor="wa-input">{T.inputPlaceholder}</label>
        <input
          id="wa-input"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          maxLength={300}
          autoComplete="off"
          placeholder={T.inputPlaceholder}
          className="min-h-11 flex-1 rounded-full bg-[var(--wa-in)] px-4 text-base text-ink placeholder:text-muted/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wa-green)]"
        />
        <button type="submit" aria-label={T.send} disabled={!draft.trim() || typing} className="grid size-11 shrink-0 place-items-center rounded-full bg-[var(--wa-green)] text-[#06281c] transition-opacity disabled:opacity-50">
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-current"><path d="M3.4 20.4 21 12 3.4 3.6 3.4 10l12.6 2-12.6 2z" /></svg>
        </button>
      </form>

      {/* Список WhatsApp: всплывает снизу */}
      {sheet?.list && (
        <div className="absolute inset-0 z-10 flex flex-col justify-end bg-black/55" onClick={() => setSheet(null)}>
          <div role="dialog" aria-modal="true" aria-label={sheet.list.button} className="sheet-in max-h-[78%] overflow-y-auto rounded-t-3xl bg-[var(--wa-head)] pb-3" onClick={(e) => e.stopPropagation()}>
            <div className="sticky top-0 flex items-center justify-between bg-[var(--wa-head)] px-5 pt-4 pb-2">
              <p className="font-semibold">{sheet.list.button}</p>
              <button type="button" onClick={() => setSheet(null)} className="rounded-full px-2 py-1 text-sm text-muted hover:text-ink">{T.listClose}</button>
            </div>
            <ul>
              {sheet.list.rows.map((r) => (
                <li key={r.id}>
                  <button type="button" onClick={() => pick(r)} className="flex w-full items-center gap-3 px-5 py-3 text-left transition-colors hover:bg-white/5">
                    <span className="min-w-0 flex-1">
                      <span className="block text-[15px]">{r.title}</span>
                      {r.desc && <span className="block text-[13px] text-muted">{r.desc}</span>}
                    </span>
                    <span aria-hidden="true" className="size-5 shrink-0 rounded-full border-2 border-muted/60" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}
