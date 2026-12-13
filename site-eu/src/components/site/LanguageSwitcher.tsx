"use client";

import { useEffect, useId, useRef, useState } from "react";

const LANGS = [
  { code: "EN", name: "English", ready: true },
  { code: "DE", name: "Deutsch", ready: false },
  { code: "PL", name: "Polski", ready: false },
  { code: "FR", name: "Français", ready: false },
];

/**
 * Language switcher: EN is active, DE / PL / FR are marked “coming soon”.
 * `inline` — a row of pills (mobile menu); otherwise a compact dropdown (header).
 */
export default function LanguageSwitcher({ inline = false }: { inline?: boolean }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        root.current?.querySelector("button")?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const items = LANGS.map((l) => (
    <li key={l.code}>
      {l.ready ? (
        <span
          aria-current="true"
          lang={l.code.toLowerCase()}
          className={`flex items-center justify-between gap-4 rounded-xl px-3 py-2 text-sm font-semibold ${inline ? "border border-accent bg-accent text-accent-ink" : "text-ink"}`}
        >
          <span>
            {l.code}
            {!inline && <span className="ml-2 font-medium text-muted">{l.name}</span>}
          </span>
          {!inline && <span aria-hidden="true" className="text-accent">✓</span>}
        </span>
      ) : (
        <span
          aria-disabled="true"
          lang={l.code.toLowerCase()}
          className={`flex items-center justify-between gap-4 rounded-xl px-3 py-2 text-sm text-muted ${inline ? "border border-line" : ""}`}
        >
          <span>
            {l.code}
            {!inline && <span className="ml-2">{l.name}</span>}
          </span>
          <span className="text-xs" lang="en">{inline ? <span className="sr-only">coming soon</span> : "coming soon"}</span>
        </span>
      )}
    </li>
  ));

  if (inline) {
    return (
      <div>
        <p className="mb-3 text-sm text-muted" id={`${listId}-label`}>Language · DE, PL and FR coming soon</p>
        <ul aria-labelledby={`${listId}-label`} className="flex flex-wrap gap-2">{items}</ul>
      </div>
    );
  }

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        aria-label="EN — change language (current: English)"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex h-11 items-center gap-1.5 rounded-full border border-line px-3.5 text-sm font-semibold transition-colors hover:bg-surface-2"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" />
        </svg>
        EN
        <span aria-hidden="true" className={`text-xs transition-transform ${open ? "rotate-180" : ""}`}>▾</span>
      </button>
      <ul id={listId} hidden={!open} aria-label="Available languages" className="absolute right-0 top-[calc(100%+8px)] z-10 w-60 rounded-2xl border border-line bg-surface p-2 shadow-[0_20px_50px_-20px_rgb(0_0_0/0.8)]">
        {items}
      </ul>
    </div>
  );
}
