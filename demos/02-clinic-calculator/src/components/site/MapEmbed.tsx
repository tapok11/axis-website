"use client";

import { useState } from "react";
import { market } from "@/config/markets";
import { studio, t } from "@/content";
import { mapEmbedUrl } from "@/lib/maps";

/**
 * Карта грузится по нажатию: страница остаётся быстрой (Lighthouse),
 * а сторонние скрипты не тянутся без нужды.
 */
export default function MapEmbed() {
  const [show, setShow] = useState(false);

  if (show) {
    return (
      <iframe
        title={`${t.mapTitle}: ${studio.contacts.address}`}
        src={mapEmbedUrl()}
        className="h-full min-h-[360px] w-full rounded-3xl border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setShow(true)}
      className="group relative flex h-full min-h-[360px] w-full items-center justify-center overflow-hidden rounded-3xl border border-line bg-surface-2"
    >
      {/* Стилизованная «карта»-заглушка */}
      <svg className="absolute inset-0 h-full w-full opacity-60" aria-hidden="true">
        <defs>
          <pattern id="grid" width="56" height="56" patternUnits="userSpaceOnUse">
            <path d="M56 0H0V56" fill="none" stroke="var(--line)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        <path d="M-20 240 C 120 200, 220 320, 420 260 S 700 180, 900 230" stroke="var(--surface)" strokeWidth="22" fill="none" />
        <path d="M260 -20 C 240 120, 300 260, 280 600" stroke="var(--surface)" strokeWidth="16" fill="none" />
      </svg>
      <span className="relative flex flex-col items-center gap-4">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-accent text-accent-ink shadow-[0_12px_30px_-10px_var(--accent)] transition-transform group-hover:-translate-y-1">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 21s-7-6.1-7-11.5A7 7 0 0 1 19 9.5C19 14.9 12 21 12 21Z" stroke="currentColor" strokeWidth="1.8" />
            <circle cx="12" cy="9.5" r="2.5" stroke="currentColor" strokeWidth="1.8" />
          </svg>
        </span>
        <span className="rounded-full bg-bg px-4 py-2 text-sm font-semibold shadow-sm">
          {t.mapShow} {market.map.provider === "2gis" ? "2GIS" : "Google"}
        </span>
      </span>
    </button>
  );
}
