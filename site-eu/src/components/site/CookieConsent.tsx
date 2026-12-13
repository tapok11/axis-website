"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BANNER_EVENT, readConsent, saveConsent, subscribeConsentOpen } from "@/lib/consent";

/**
 * GDPR cookie banner: shown on the first visit, fixed at the bottom.
 * "Accept all" and "Reject all" are equally prominent; "Settings" lets the visitor choose per category.
 * Nothing non-essential runs before a choice (see src/lib/consent.ts).
 */
export default function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const firstButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const saved = readConsent();
    // Reading localStorage is only possible after hydration
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!saved) setOpen(true);
    return subscribeConsentOpen(() => {
      const cur = readConsent();
      setAnalytics(cur?.analytics ?? false);
      setMarketing(cur?.marketing ?? false);
      setSettings(true);
      setOpen(true);
      requestAnimationFrame(() => firstButton.current?.focus());
    });
  }, []);

  useEffect(() => {
    window.dispatchEvent(new CustomEvent(BANNER_EVENT, { detail: open }));
    document.documentElement.dataset.cookieBanner = open ? "open" : "closed";
  }, [open]);

  const decide = (choice: { analytics: boolean; marketing: boolean }) => {
    saveConsent(choice);
    setOpen(false);
    setSettings(false);
  };

  if (!open) return null;

  return (
    <section
      role="region"
      aria-labelledby="cookie-title"
      aria-describedby="cookie-text"
      className="fixed inset-x-0 bottom-0 z-[60] p-3 pb-[max(12px,env(safe-area-inset-bottom))] md:p-5"
    >
      <div className="mx-auto max-w-[1100px] rounded-3xl border border-line bg-surface p-5 shadow-[0_-12px_50px_-12px_rgb(0_0_0/0.7)] md:p-6">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:gap-8">
          <div className="flex-1">
            <h2 id="cookie-title" className="text-base font-semibold">Your privacy choices</h2>
            <p id="cookie-text" className="mt-2 text-sm leading-relaxed text-muted">
              We only use what is strictly necessary to run this site. With your permission we may also use analytics to improve it. Nothing
              non-essential runs until you decide. You can change your choice any time via “Cookie settings” in the footer. Read our{" "}
              <Link href="/privacy" className="text-ink underline underline-offset-2">Privacy Policy</Link>.
            </p>
          </div>
          {/* Both buttons share one style on purpose: rejecting is as easy as accepting */}
          <div className="grid shrink-0 grid-cols-2 gap-2 sm:flex sm:flex-wrap">
            <button ref={firstButton} type="button" onClick={() => decide({ analytics: false, marketing: false })} className="btn border border-ink/80 bg-transparent text-ink hover:bg-surface-2">
              Reject all
            </button>
            <button type="button" onClick={() => decide({ analytics: true, marketing: true })} className="btn border border-ink/80 bg-transparent text-ink hover:bg-surface-2">
              Accept all
            </button>
            <button
              type="button"
              onClick={() => setSettings((v) => !v)}
              aria-expanded={settings}
              aria-controls="cookie-settings"
              className="btn col-span-2 px-4 text-muted underline underline-offset-4 hover:text-ink sm:col-span-1"
            >
              Settings
            </button>
          </div>
        </div>

        <div id="cookie-settings" hidden={!settings} className="mt-5 border-t border-line pt-5">
          <fieldset>
            <legend className="sr-only">Cookie categories</legend>
            <ul className="grid gap-3 md:grid-cols-3">
              <li className="rounded-2xl bg-bg p-4">
                <label className="flex items-start gap-3 text-sm">
                  <input type="checkbox" checked disabled className="mt-0.5 size-5 shrink-0 accent-[var(--accent)]" />
                  <span>
                    <span className="block font-semibold">Strictly necessary</span>
                    <span className="mt-1 block text-muted">Stores this choice. Always on.</span>
                  </span>
                </label>
              </li>
              <li className="rounded-2xl bg-bg p-4">
                <label className="flex cursor-pointer items-start gap-3 text-sm">
                  <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} className="mt-0.5 size-5 shrink-0 accent-[var(--accent)]" />
                  <span>
                    <span className="block font-semibold">Analytics</span>
                    <span className="mt-1 block text-muted">Anonymous visit statistics. Off until you allow it.</span>
                  </span>
                </label>
              </li>
              <li className="rounded-2xl bg-bg p-4">
                <label className="flex cursor-pointer items-start gap-3 text-sm">
                  <input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} className="mt-0.5 size-5 shrink-0 accent-[var(--accent)]" />
                  <span>
                    <span className="block font-semibold">Marketing</span>
                    <span className="mt-1 block text-muted">Ad measurement. Off until you allow it.</span>
                  </span>
                </label>
              </li>
            </ul>
          </fieldset>
          <button type="button" onClick={() => decide({ analytics, marketing })} className="btn-primary mt-4 w-full sm:w-auto">
            Save my choice
          </button>
        </div>
      </div>
    </section>
  );
}
