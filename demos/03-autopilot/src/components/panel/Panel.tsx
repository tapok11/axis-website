"use client";

import { useCallback, useSyncExternalStore } from "react";
import { studioInfo } from "@/data/demo";
import Overview from "./Overview";
import Returns from "./Returns";
import ReviewBot from "./ReviewBot";
import Settings from "./Settings";
import Toasts from "./Toasts";
import { clientStatus, PanelProvider, usePanel } from "./store";

const TABS = [
  { id: "overview", label: "Обзор", icon: "◧" },
  { id: "reviews", label: "Бот отзывов 2GIS", icon: "★" },
  { id: "returns", label: "Возврат клиентов", icon: "↻" },
  { id: "settings", label: "Настройки", icon: "⚙" },
] as const;
type TabId = (typeof TABS)[number]["id"];

const isTab = (v: string): v is TabId => TABS.some((t) => t.id === v);

// Вкладка хранится в #хэше: ссылку можно отправить клиенту сразу на нужный экран
function subscribe(cb: () => void) {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
}
const readHash = (): TabId => {
  const h = window.location.hash.slice(1);
  return isTab(h) ? h : "overview";
};

export default function Panel() {
  return (
    <PanelProvider>
      <Shell />
      <Toasts />
    </PanelProvider>
  );
}

function Shell() {
  const tab = useSyncExternalStore(subscribe, readHash, () => "overview" as TabId);
  const go = useCallback((id: string) => {
    if (!isTab(id)) return;
    history.replaceState(null, "", `#${id}`);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
  const current = TABS.find((t) => t.id === tab)!;

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[260px_1fr]">
      <aside className="hidden border-r border-line bg-surface lg:flex lg:flex-col lg:p-5">
        <Brand />
        <nav aria-label="Разделы панели" className="mt-8">
          <TabList tab={tab} go={go} vertical />
        </nav>
        <div className="mt-auto rounded-2xl bg-surface-2 p-4 text-sm">
          <p className="font-semibold">{studioInfo.name}</p>
          <p className="text-muted">Алматы · подключено к 2GIS</p>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-30 border-b border-line bg-bg/85 backdrop-blur">
          <div className="flex items-center justify-between gap-3 px-4 py-3 md:px-8">
            <div className="lg:hidden">
              <Brand />
            </div>
            <h1 className="hidden text-xl font-semibold tracking-[-0.02em] lg:block">{current.label}</h1>
            <div className="flex items-center gap-2">
              <span className="rounded-full border border-dashed border-line px-3 py-1 text-xs font-semibold text-muted">Демо-данные</span>
              <ActivePill />
            </div>
          </div>
          <nav aria-label="Разделы панели" className="overflow-x-auto px-4 pb-3 lg:hidden">
            <TabList tab={tab} go={go} />
          </nav>
        </header>

        <main id="main" className="px-4 py-5 md:px-8 md:py-8">
          <h1 className="sr-only lg:hidden">{current.label}</h1>
          {tab === "overview" && <Overview go={go} />}
          {tab === "reviews" && <ReviewBot />}
          {tab === "returns" && <Returns />}
          {tab === "settings" && <Settings />}
          <footer className="mt-10 flex flex-wrap justify-between gap-3 border-t border-line pt-5 text-sm text-muted">
            <span>Демо-версия. Клиенты и цифры вымышлены, сообщения никуда не отправляются.</span>
            <span className="flex gap-4">
              <a className="underline-offset-4 hover:underline" href="/privacy">Конфиденциальность</a>
              {process.env.NEXT_PUBLIC_AXIS_URL && (
                <a className="underline-offset-4 hover:underline" href={process.env.NEXT_PUBLIC_AXIS_URL}>Сделано в Axis Website</a>
              )}
            </span>
          </footer>
        </main>
      </div>
    </div>
  );
}

function Brand() {
  return (
    <a href="#overview" className="flex items-center gap-2.5">
      <span aria-hidden="true" className="grid size-9 place-items-center rounded-xl bg-accent text-lg font-bold text-accent-ink">A</span>
      <span className="leading-tight">
        <span className="block font-semibold tracking-[-0.02em]">Axis Автопилот</span>
        <span className="block text-xs text-muted">отзывы и возврат клиентов</span>
      </span>
    </a>
  );
}

function TabList({ tab, go, vertical }: { tab: TabId; go: (id: string) => void; vertical?: boolean }) {
  const { state } = usePanel();
  const due = state.clients.filter((c) => clientStatus(c, state.settings.cycles) === "due").length;
  const neg = state.log.filter((e) => e.route === "private" && !e.resolved).length;
  const badge: Partial<Record<TabId, number>> = { returns: due, reviews: neg };
  return (
    <ul className={vertical ? "space-y-1" : "flex gap-1.5"}>
      {TABS.map((t) => (
        <li key={t.id}>
          <a
            href={`#${t.id}`}
            onClick={(e) => {
              e.preventDefault();
              go(t.id);
            }}
            aria-current={tab === t.id ? "page" : undefined}
            className={`flex items-center gap-3 whitespace-nowrap rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
              tab === t.id ? "bg-ink text-bg" : "text-ink hover:bg-surface-2"
            }`}
          >
            <span aria-hidden="true" className="w-4 text-center">{t.icon}</span>
            {t.label}
            {!!badge[t.id] && (
              <span className={`ml-auto rounded-full px-2 py-0.5 text-xs ${tab === t.id ? "bg-bg/20" : "bg-accent-soft"}`}>
                {badge[t.id]}
              </span>
            )}
          </a>
        </li>
      ))}
    </ul>
  );
}

function ActivePill() {
  return (
    <span className="hidden items-center gap-2 rounded-full bg-[var(--good-soft)] px-3 py-1 text-xs font-semibold text-[var(--good)] sm:flex">
      <span className="relative flex size-2">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-[var(--good)] opacity-60 motion-reduce:hidden" />
        <span className="relative inline-flex size-2 rounded-full bg-[var(--good)]" />
      </span>
      Автопилот включён
    </span>
  );
}
