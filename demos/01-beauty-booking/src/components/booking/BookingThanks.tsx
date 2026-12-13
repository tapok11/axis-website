"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { studio, t, fill } from "@/content";
import { formatDateLong, formatTime } from "@/lib/format";
import { BOOKING_STORAGE_KEY, type BookingSummary } from "@/lib/booking";
import { buildIcs, downloadIcs } from "@/lib/ics";

export default function BookingThanks() {
  // Данные записи лежат в sessionStorage браузера; на сервере их нет
  const raw = useSyncExternalStore(
    noopSubscribe,
    () => sessionStorage.getItem(BOOKING_STORAGE_KEY) ?? "",
    () => null,
  );
  const ready = raw !== null;
  const data = parse(raw);

  const service = studio.services.find((s) => s.id === data?.serviceId);
  const master = studio.masters.find((m) => m.id === data?.masterId);
  const start = data ? new Date(data.start) : null;

  function addToCalendar() {
    if (!service || !start) return;
    const ics = buildIcs({
      title: `${service.name} — ${studio.brand.name}`,
      start,
      durationMin: service.durationMin,
      location: studio.contacts.address,
      description: fill(t.bookingThanks.calendarDescription, { master: master?.name ?? "", phone: studio.contacts.phone }),
    });
    downloadIcs("zapis.ics", ics);
  }

  return (
    <div className="card mx-auto max-w-xl p-8 text-center md:p-12">
      <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-accent text-accent-ink" aria-hidden="true">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
          <path d="M5 12.5 10 17l9-10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="[stroke-dasharray:24] animate-[draw_0.6s_ease-out_both]" />
        </svg>
      </div>
      <h1 className="h-display mt-6 text-5xl">{data ? fill(t.bookingThanks.titleNamed, { name: data.name }) : t.bookingThanks.title}</h1>

      {ready && service && start ? (
        <dl className="mt-8 grid gap-4 rounded-2xl bg-surface-2 p-5 text-left text-sm sm:grid-cols-2">
          <div><dt className="text-muted">{t.bookingThanks.service}</dt><dd className="font-semibold">{service.name}</dd></div>
          <div><dt className="text-muted">{t.bookingThanks.master}</dt><dd className="font-semibold">{master?.name}</dd></div>
          <div><dt className="text-muted">{t.bookingThanks.when}</dt><dd className="font-semibold first-letter:uppercase">{formatDateLong(start)}, {formatTime(start)}</dd></div>
          <div><dt className="text-muted">{t.bookingThanks.where}</dt><dd className="font-semibold">{studio.contacts.address}</dd></div>
        </dl>
      ) : (
        ready && <p className="mt-6 text-muted">{t.bookingThanks.detailsSoon}</p>
      )}

      <p className="mt-6 leading-relaxed text-muted">{fill(t.bookingThanks.waiting, { phone: studio.contacts.phone })}</p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
        {service && start && (
          <button type="button" onClick={addToCalendar} className="btn-primary">
            {t.bookingThanks.addToCalendar}
          </button>
        )}
        <Link href="/" className="btn-ghost">{t.toHome}</Link>
      </div>
    </div>
  );
}

const noopSubscribe = () => () => {};

function parse(raw: string | null): BookingSummary | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as BookingSummary;
  } catch {
    return null;
  }
}
