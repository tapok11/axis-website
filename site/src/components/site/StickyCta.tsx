"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/content";

/** Закреплённая кнопка на телефоне (Приоритет 1, п. 2). Прячется, когда видна форма. */
export default function StickyCta() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [covered, setCovered] = useState(false);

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

  useEffect(() => {
    if (!isHome) return;
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  const visible = (!isHome || scrolled) && !covered;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 p-3 pb-[max(12px,env(safe-area-inset-bottom))] transition-[transform,opacity] duration-300 md:hidden ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"
      }`}
      inert={!visible}
    >
      <div className="flex items-center gap-3 rounded-full bg-surface/90 p-1.5 pl-5 shadow-[0_12px_40px_-12px_rgb(0_0_0/0.6)] ring-1 ring-line backdrop-blur-xl">
        <span className="text-xs leading-tight text-muted">{site.contact.responsePromise}</span>
        <Link href="/#contact" className="btn-primary ml-auto">
          {site.ui.cta}
        </Link>
      </div>
    </div>
  );
}
