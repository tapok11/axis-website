"use client";

import Link from "next/link";
import { useState } from "react";
import { studio, t } from "@/content";
import { formatDuration, formatPrice } from "@/lib/format";
import SectionHead from "./SectionHead";

export default function Services() {
  const { categories, services, ui } = studio;
  const [active, setActive] = useState(categories[0].id);
  const list = services.filter((s) => s.categoryId === active);

  return (
    <section id="services" aria-labelledby="services-title" className="section">
      <div className="container-x">
        <SectionHead eyebrow={t.sections.services.eyebrow} title={t.sections.services.title} />

        <div role="tablist" aria-label={t.sections.services.tabsLabel} className="-mx-5 mb-8 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:px-0">
          {categories.map((c) => (
            <button
              key={c.id}
              role="tab"
              type="button"
              id={`tab-${c.id}`}
              aria-selected={active === c.id}
              aria-controls="services-panel"
              onClick={() => setActive(c.id)}
              className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                active === c.id ? "bg-ink text-bg" : "border border-line text-ink hover:bg-surface-2"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        <div id="services-panel" role="tabpanel" aria-labelledby={`tab-${active}`} className="grid gap-3 md:grid-cols-2">
          <ul className="contents">
          {list.map((s) => (
            <li key={s.id} className="card group flex flex-col gap-5 p-6 transition-colors hover:border-accent/40 md:p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold tracking-[-0.01em]">{s.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.description}</p>
                </div>
                <p className="shrink-0 text-right">
                  <span className="block text-lg font-semibold whitespace-nowrap">{formatPrice(s.priceFrom)}</span>
                  <span className="text-sm text-muted">{formatDuration(s.durationMin)}</span>
                </p>
              </div>
              <Link
                href={`/booking?service=${s.id}`}
                className="inline-flex items-center gap-2 self-start text-sm font-semibold text-accent"
                aria-label={`${ui.book}: ${s.name}`}
              >
                {ui.book} <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
          </ul>
        </div>
        <p className="mt-6 text-sm text-muted">{ui.pricesNote}</p>
      </div>
    </section>
  );
}
