"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { studio, t } from "@/content";

/** Закреплённая кнопка записи на мобильном (Приоритет 1, п. 2). */
export default function StickyCta() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [covered, setCovered] = useState(false);

  // Прячем кнопку, когда на экране уже есть калькулятор или форма с такой же кнопкой
  useEffect(() => {
    const els = document.querySelectorAll("[data-hide-sticky-cta]");
    if (!els.length) return;
    const seen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) seen.add(e.target);
        else seen.delete(e.target);
      }
      setCovered(seen.size > 0);
    });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  // На главной кнопка появляется, когда первый экран с такими же кнопками прокручен
  useEffect(() => {
    if (!isHome) return;
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  if (pathname.startsWith("/calculator")) return null;
  const visible = (!isHome || scrolled) && !covered;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 p-3 pb-[max(12px,env(safe-area-inset-bottom))] transition-[transform,opacity] duration-300 md:hidden ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"
      }`}
      inert={!visible}
    >
      <div className="flex gap-2 rounded-full bg-bg/90 p-1.5 shadow-[0_12px_40px_-12px_rgb(0_0_0/0.35)] ring-1 ring-line backdrop-blur-xl">
        <Link href="/calculator" className="btn-primary flex-1">
          {studio.ui.cta}
        </Link>
        <a href={studio.contacts.phoneHref} className="btn-ghost min-w-12 px-0" aria-label={`${t.call}: ${studio.contacts.phone}`}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </div>
  );
}
