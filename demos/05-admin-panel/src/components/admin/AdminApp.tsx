"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { text } from "@/content";
import { useSlickPill } from "@/lib/useSlickPill";
import SlickPillIndicator from "./SlickPill";
import { AdminProvider, useAdmin } from "./store";
import { Icon, Toasts } from "./ui";
import Overview from "./Overview";
import Bookings from "./Bookings";
import Prices from "./Prices";
import Reviews from "./Reviews";
import Reminders from "./Reminders";
import Settings from "./Settings";
import AddBooking from "./AddBooking";

const TABS = [
  { id: "overview", label: text.nav.overview, short: text.nav.overview, icon: "overview" },
  { id: "bookings", label: text.nav.bookings, short: text.nav.bookingsShort, icon: "bookings" },
  { id: "prices", label: text.nav.prices, short: text.nav.pricesShort, icon: "prices" },
  { id: "reviews", label: text.nav.reviews, short: text.nav.reviewsShort, icon: "reviews" },
  { id: "reminders", label: text.nav.reminders, short: text.nav.reminders, icon: "reminders" },
  { id: "settings", label: text.nav.settings, short: text.nav.settings, icon: "settings" },
] as const;
export type TabId = (typeof TABS)[number]["id"];
const isTab = (v: string): v is TabId => TABS.some((t) => t.id === v);
/** На телефоне в нижней панели — 4 раздела и «Ещё» */
const MOBILE: TabId[] = ["overview", "bookings", "prices", "reviews"];

// Раздел хранится в #хэше: клиенту можно отправить ссылку сразу на нужный экран
function subscribeHash(cb: () => void) {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
}
const readHash = (): TabId => {
  const h = window.location.hash.slice(1);
  return isTab(h) ? h : "overview";
};

/** Куда ведёт «Хочу такую же»: форма на сайте студии, иначе WhatsApp студии. Без адресов кнопки нет. */
function leadHref() {
  const site = process.env.NEXT_PUBLIC_AXIS_URL;
  if (site) return `${site.replace(/\/$/, "")}/#contact`;
  const wa = (process.env.NEXT_PUBLIC_CONTACT_WHATSAPP ?? "").replace(/\D/g, "");
  if (wa) return `https://wa.me/${wa}?text=${encodeURIComponent(text.plaque.waText)}`;
  return null;
}

export default function AdminApp() {
  return (
    <AdminProvider>
      <Shell />
      <Toasts />
    </AdminProvider>
  );
}

function Shell() {
  const { state, dispatch } = useAdmin();
  const tab = useSyncExternalStore(subscribeHash, readHash, () => "overview" as TabId);
  const [moreOpen, setMoreOpen] = useState(false);
  const [addOpen, setAddOpen] = useState(false);

  const go = useCallback((id: string) => {
    if (!isTab(id)) return;
    history.replaceState(null, "", `#${id}`);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
    window.scrollTo({ top: 0, behavior: "smooth" });
    setMoreOpen(false);
  }, []);

  // Время в ленте — от момента открытия; «живые» события — раз в 12 секунд, пока вкладка видна
  useEffect(() => {
    dispatch({ type: "boot", now: Date.now() });
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      if (document.visibilityState === "visible") dispatch({ type: "live", now: Date.now() });
      timer = setTimeout(tick, 12000);
    };
    timer = setTimeout(tick, 7000);
    return () => clearTimeout(timer);
  }, [dispatch]);

  const current = TABS.find((t) => t.id === tab)!;
  const pending = state.bookings.filter((b) => b.status === "pending").length;
  const waiting = state.reviews.filter((r) => r.route === "private" && !r.resolved).length;
  const badges: Partial<Record<TabId, number>> = { bookings: pending, reviews: waiting };

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[272px_1fr]">
      {/* ---------- Боковое меню (десктоп) ---------- */}
      <aside className="sticky top-0 hidden h-dvh flex-col border-r border-line bg-surface/60 p-5 lg:flex">
        <Brand go={go} />
        <SideNav tab={tab} go={go} badges={badges} />
        <div className="mt-auto">
          <Plaque />
        </div>
      </aside>

      <div className="min-w-0">
        {/* ---------- Шапка ---------- */}
        <header className="sticky top-0 z-30 border-b border-line bg-bg/80 backdrop-blur-xl">
          <div className="flex items-center justify-between gap-3 px-4 py-3 md:px-8">
            <div className="lg:hidden">
              <Brand go={go} compact />
            </div>
            <p className="hidden text-sm font-semibold text-muted lg:block">
              {state.business.name} <span aria-hidden="true">·</span> {current.label}
            </p>
            <div className="flex items-center gap-2">
              <span className="chip hidden border border-dashed border-line-strong text-muted sm:inline-flex">{text.plaque.title}</span>
              <HintsToggle />
            </div>
          </div>
        </header>

        <main id="main" className="px-4 pt-5 pb-32 md:px-8 md:pt-8 lg:pb-12">
          <h1 className="sr-only">{`${text.brand.name}: ${current.label}`}</h1>
          {tab === "overview" && <Overview go={go} onAdd={() => setAddOpen(true)} />}
          {tab === "bookings" && <Bookings onAdd={() => setAddOpen(true)} />}
          {tab === "prices" && <Prices />}
          {tab === "reviews" && <Reviews />}
          {tab === "reminders" && <Reminders />}
          {tab === "settings" && <Settings />}

          <footer className="mt-16 border-t border-line pt-6 text-sm text-muted">
            <div className="lg:hidden">
              <Plaque />
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 lg:mt-0">
              <span className="max-w-xl">{text.footer.note}</span>
              <Link href="/privacy" className="underline-offset-4 hover:text-ink hover:underline">
                {text.footer.privacy}
              </Link>
            </div>
          </footer>
        </main>
      </div>

      <BottomNav tab={tab} go={go} badges={badges} onMore={() => setMoreOpen(true)} />
      <MoreSheet open={moreOpen} onClose={() => setMoreOpen(false)} tab={tab} go={go} badges={badges} />
      <AddBooking open={addOpen} onClose={() => setAddOpen(false)} />
    </div>
  );
}

function Brand({ go, compact }: { go: (id: string) => void; compact?: boolean }) {
  const { state } = useAdmin();
  return (
    <a
      href="#overview"
      onClick={(e) => {
        e.preventDefault();
        go("overview");
      }}
      className="flex items-center gap-2.5"
    >
      <span aria-hidden="true" className="h-display grid size-9 place-items-center rounded-xl bg-accent text-[15px] text-accent-ink">A</span>
      <span className="leading-tight">
        <span className="block text-[15px] font-bold tracking-[-0.02em]">{text.brand.name}</span>
        <span className="block text-xs text-muted">{compact ? state.business.name : text.brand.sub}</span>
      </span>
    </a>
  );
}

type NavProps = { tab: TabId; go: (id: string) => void; badges: Partial<Record<TabId, number>> };

/** Боковое меню со slickPill: ведущий край 0.36 с, догоняющий 0.65 с; при наведении индикатор едет к пункту */
function SideNav({ tab, go, badges }: NavProps) {
  const [hover, setHover] = useState<number | null>(null);
  const active = TABS.findIndex((t) => t.id === tab);
  const { containerRef, indicatorRef } = useSlickPill<HTMLUListElement>({ index: hover ?? active });
  return (
    <nav aria-label={text.nav.label} className="mt-8">
      <ul ref={containerRef} className="relative space-y-1" onMouseLeave={() => setHover(null)}>
        <SlickPillIndicator indicatorRef={indicatorRef} radius={14} />
        {TABS.map((t, i) => (
          <li key={t.id} data-slick-item className="relative z-[1]">
            <a
              href={`#${t.id}`}
              onClick={(e) => {
                e.preventDefault();
                go(t.id);
              }}
              onMouseEnter={() => setHover(i)}
              onFocus={() => setHover(i)}
              onBlur={() => setHover(null)}
              aria-current={tab === t.id ? "page" : undefined}
              className={`flex min-h-11 items-center gap-3 rounded-[14px] px-3.5 text-[14px] font-medium transition-colors ${tab === t.id ? "text-accent" : "text-muted hover:text-ink"}`}
            >
              <Icon name={t.icon} />
              {t.label}
              {!!badges[t.id] && <span className="ml-auto rounded-full bg-accent px-2 py-0.5 text-[11px] font-bold text-accent-ink tabular-nums">{badges[t.id]}</span>}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Нижняя панель на телефоне: тот же slickPill, по горизонтали */
function BottomNav({ tab, go, badges, onMore }: NavProps & { onMore: () => void }) {
  const idx = MOBILE.indexOf(tab);
  const { containerRef, indicatorRef } = useSlickPill<HTMLUListElement>({ index: idx === -1 ? MOBILE.length : idx });
  return (
    <nav aria-label={text.nav.label} className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-bg/90 px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-xl lg:hidden">
      <ul ref={containerRef} className="relative mx-auto grid max-w-md grid-cols-5">
        <SlickPillIndicator indicatorRef={indicatorRef} radius={14} />
        {MOBILE.map((id) => {
          const t = TABS.find((x) => x.id === id)!;
          return (
            <li key={id} data-slick-item className="relative z-[1]">
              <a
                href={`#${id}`}
                onClick={(e) => {
                  e.preventDefault();
                  go(id);
                }}
                aria-current={tab === id ? "page" : undefined}
                className={`relative flex min-h-14 flex-col items-center justify-center gap-1 text-[11px] font-semibold ${tab === id ? "text-accent" : "text-muted"}`}
              >
                <Icon name={t.icon} />
                {t.short}
                {!!badges[id] && <span className="absolute top-1 right-[calc(50%-20px)] grid min-w-4.5 place-items-center rounded-full bg-accent px-1 text-[10px] leading-[18px] font-bold text-accent-ink">{badges[id]}</span>}
              </a>
            </li>
          );
        })}
        <li data-slick-item className="relative z-[1]">
          <button
            type="button"
            onClick={onMore}
            aria-haspopup="dialog"
            className={`flex min-h-14 w-full flex-col items-center justify-center gap-1 text-[11px] font-semibold ${idx === -1 ? "text-accent" : "text-muted"}`}
          >
            <Icon name="more" />
            {text.nav.more}
          </button>
        </li>
      </ul>
    </nav>
  );
}

/** Выдвижное меню «Ещё» на телефоне: все разделы, подсказки и плашка студии */
function MoreSheet({ open, onClose, tab, go, badges }: NavProps & { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-label={text.nav.moreTitle}
      className="m-0 mt-auto max-h-[85dvh] w-full max-w-none overflow-y-auto rounded-t-3xl border border-line bg-surface p-0 text-ink lg:hidden"
    >
      <div className="p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
        <div className="flex items-center justify-between">
          <p className="text-lg font-bold">{text.nav.moreTitle}</p>
          <button type="button" onClick={onClose} className="grid size-11 place-items-center rounded-full border border-line" aria-label={text.nav.close}>
            <Icon name="close" />
          </button>
        </div>
        <ul className="mt-4 grid grid-cols-2 gap-2">
          {TABS.map((t) => (
            <li key={t.id}>
              <a
                href={`#${t.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  go(t.id);
                }}
                aria-current={tab === t.id ? "page" : undefined}
                className={`flex min-h-14 items-center gap-2.5 rounded-2xl border px-3.5 text-[14px] font-medium ${tab === t.id ? "border-accent/50 bg-accent-soft text-accent" : "border-line bg-surface-2"}`}
              >
                <Icon name={t.icon} />
                <span className="leading-tight">{t.label}</span>
                {!!badges[t.id] && <span className="ml-auto rounded-full bg-accent px-1.5 text-[11px] font-bold text-accent-ink">{badges[t.id]}</span>}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex items-center justify-between rounded-2xl border border-line bg-surface-2 px-4 py-2">
          <span className="text-sm font-medium">{text.hints.label}</span>
          <HintsToggle />
        </div>
        <div className="mt-4">
          <Plaque />
        </div>
      </div>
    </dialog>
  );
}

function HintsToggle() {
  const { state, dispatch } = useAdmin();
  return (
    <button
      type="button"
      aria-pressed={state.hints}
      aria-label={text.hints.label}
      onClick={() => dispatch({ type: "hints", on: !state.hints })}
      className={`btn btn-sm border ${state.hints ? "border-accent/50 bg-accent-soft text-accent" : "border-line-strong text-muted"}`}
    >
      <Icon name="spark" className="size-4" />
      {state.hints ? text.hints.on : text.hints.off}
    </button>
  );
}

/** «Демо на тестовых данных · Сделано в Axis Website» + «Хочу такую же» */
function Plaque() {
  const href = leadHref();
  return (
    <div className="rounded-2xl border border-line bg-gradient-to-br from-surface-2 to-surface p-4">
      <p className="text-[13px] font-semibold">{text.plaque.title}</p>
      <p className="mt-0.5 text-xs text-muted">{text.plaque.madeBy}</p>
      {href && (
        <a href={href} target="_blank" rel="noopener noreferrer" className="btn-primary btn-sm mt-3 w-full whitespace-normal text-center leading-tight">
          {text.plaque.cta}
          <span className="sr-only"> (откроется в новой вкладке)</span>
        </a>
      )}
    </div>
  );
}
