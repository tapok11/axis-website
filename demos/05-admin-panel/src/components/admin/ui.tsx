"use client";

import { useEffect, useSyncExternalStore, type ReactNode } from "react";
import { text } from "@/content";
import { useAdmin, type Toast } from "./store";

/* ---------- Иконки: тонкая линия 1.6px, 20×20 ---------- */
const paths: Record<string, ReactNode> = {
  overview: <><rect x="3" y="3" width="6" height="8" rx="1.5" /><rect x="11" y="3" width="6" height="5" rx="1.5" /><rect x="3" y="13" width="6" height="4" rx="1.5" /><rect x="11" y="10" width="6" height="7" rx="1.5" /></>,
  bookings: <><rect x="3" y="4" width="14" height="13" rx="2" /><path d="M3 8h14M7 2.5v3M13 2.5v3M7 11.5h2M11 11.5h2M7 14h2" /></>,
  prices: <><path d="M10.5 2.5H16a1.5 1.5 0 0 1 1.5 1.5v5.5L9.6 17.4a1.4 1.4 0 0 1-2 0L2.6 12.4a1.4 1.4 0 0 1 0-2z" /><circle cx="13.5" cy="6.5" r="1.3" /></>,
  reviews: <path d="m10 2.8 2.2 4.5 4.9.7-3.6 3.5.9 4.9L10 14.1l-4.4 2.3.9-4.9L2.9 8l4.9-.7z" />,
  reminders: <><path d="M5 8a5 5 0 0 1 10 0c0 4.5 2 6 2 6H3s2-1.5 2-6" /><path d="M8.3 16.5a2 2 0 0 0 3.4 0" /></>,
  settings: <><circle cx="10" cy="10" r="2.6" /><path d="M10 2.5v2M10 15.5v2M2.5 10h2M15.5 10h2M4.7 4.7l1.4 1.4M13.9 13.9l1.4 1.4M4.7 15.3l1.4-1.4M13.9 6.1l1.4-1.4" /></>,
  more: <><circle cx="4.5" cy="10" r="1.2" /><circle cx="10" cy="10" r="1.2" /><circle cx="15.5" cy="10" r="1.2" /></>,
  plus: <path d="M10 4v12M4 10h12" />,
  edit: <><path d="M12.5 3.5 16.5 7.5 7 17H3v-4z" /><path d="m10.5 5.5 4 4" /></>,
  check: <path d="m4 10.5 4 4 8-9" />,
  close: <path d="m5 5 10 10M15 5 5 15" />,
  arrow: <path d="M4 10h12M11 5l5 5-5 5" />,
  search: <><circle cx="9" cy="9" r="5.5" /><path d="m13 13 4 4" /></>,
  spark: <path d="M10 2.5c.6 3.8 3.7 6.9 7.5 7.5-3.8.6-6.9 3.7-7.5 7.5-.6-3.8-3.7-6.9-7.5-7.5 3.8-.6 6.9-3.7 7.5-7.5z" />,
  chat: <path d="M3 9.5a6.5 6.5 0 1 1 3.1 5.6L3 16l.9-3A6.5 6.5 0 0 1 3 9.5z" />,
  undo: <><path d="M4 8h8.5a4 4 0 0 1 0 8H8" /><path d="M7 5 4 8l3 3" /></>,
};

export function Icon({ name, className = "size-5" }: { name: keyof typeof paths | string; className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      {paths[name]}
    </svg>
  );
}

/** Бейдж режима подсказок: виден, только когда подсказки включены */
export function Hint({ children, className = "" }: { children: ReactNode; className?: string }) {
  const { state } = useAdmin();
  if (!state.hints) return null;
  return (
    <p className={`rise inline-flex max-w-full items-start gap-1.5 rounded-xl border border-dashed border-accent/45 bg-accent-soft/60 px-2.5 py-1.5 text-[12px] leading-snug font-medium text-accent ${className}`}>
      <Icon name="spark" className="mt-px size-3.5 shrink-0" />
      <span><span className="sr-only">{text.hints.badge}: </span>{children}</span>
    </p>
  );
}

/** Тумблер с подписью состояния (role="switch") */
export function Switch({ on, onChange, label, onText, offText, size = "md" }: { on: boolean; onChange: (v: boolean) => void; label: string; onText?: string; offText?: string; size?: "sm" | "md" }) {
  const track = size === "sm" ? "h-6 w-10" : "h-7 w-12";
  const knob = size === "sm" ? "size-4.5 data-[on=true]:translate-x-4" : "size-5.5 data-[on=true]:translate-x-5";
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} onClick={() => onChange(!on)} className="group inline-flex min-h-11 items-center gap-2.5">
      <span data-on={on} className={`relative inline-flex ${track} shrink-0 items-center rounded-full border p-[3px] transition-colors ${on ? "border-transparent bg-good" : "border-line-strong bg-surface-3"}`}>
        <span data-on={on} className={`${knob} rounded-full shadow transition-transform duration-300 ${on ? "bg-[#10241a]" : "bg-muted"}`} />
      </span>
      {(onText || offText) && <span className={`text-[13px] font-semibold ${on ? "text-good" : "text-critical"}`}>{on ? onText : offText}</span>}
    </button>
  );
}

/** Сегментный переключатель (радиогруппа) */
export function Segmented<T extends string>({ value, options, onChange, label }: { value: T; options: { id: T; label: string }[]; onChange: (v: T) => void; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex rounded-full border border-line bg-surface-2 p-1">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          role="radio"
          aria-checked={value === o.id}
          onClick={() => onChange(o.id)}
          className={`min-h-9 rounded-full px-3.5 text-[13px] font-semibold transition-colors ${value === o.id ? "bg-ink text-bg" : "text-muted hover:text-ink"}`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Stars({ n, className = "" }: { n: number; className?: string }) {
  return (
    <span className={`tracking-[0.08em] ${className}`} aria-label={`${n} из 5`}>
      <span aria-hidden="true">
        <span className="text-accent">{"★".repeat(n)}</span>
        <span className="text-line-strong">{"★".repeat(5 - n)}</span>
      </span>
    </span>
  );
}

export function SectionTitle({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <h2 className="h-display text-2xl md:text-3xl">{title}</h2>
      {children}
    </div>
  );
}

export function Toasts() {
  const { state } = useAdmin();
  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-24 z-[60] flex flex-col items-center gap-2 px-4 lg:bottom-6 lg:items-end lg:pr-6">
      {state.toasts.map((t) => (
        <ToastItem key={t.id} toast={t} />
      ))}
    </div>
  );
}

function ToastItem({ toast }: { toast: Toast }) {
  const { dispatch } = useAdmin();
  useEffect(() => {
    const id = setTimeout(() => dispatch({ type: "untoast", id: toast.id }), 3800);
    return () => clearTimeout(id);
  }, [toast.id, dispatch]);
  return (
    <div role="status" className="rise pointer-events-auto flex max-w-sm items-center gap-3 rounded-2xl border border-line-strong bg-surface-3 px-4 py-3 text-sm text-ink shadow-2xl">
      <span aria-hidden="true" className={`grid size-6 shrink-0 place-items-center rounded-full ${toast.tone === "good" ? "bg-good text-[#10241a]" : "bg-accent text-accent-ink"}`}>
        <Icon name={toast.tone === "good" ? "check" : "spark"} className="size-3.5" />
      </span>
      {toast.text}
    </div>
  );
}

/* ---------- Текущее время: только в браузере (на сервере — null, без расхождения гидрации) ---------- */
let nowCache = 0;
function subscribeNow(cb: () => void) {
  const id = setInterval(cb, 30000);
  return () => clearInterval(id);
}
function readNow() {
  const t = Date.now();
  // Снимок меняется раз в 30 секунд, иначе React перерисовывал бы на каждый вызов
  if (!nowCache || t - nowCache >= 30000) nowCache = t;
  return nowCache;
}
export function useNow(): number | null {
  return useSyncExternalStore(subscribeNow, readNow, () => null);
}
