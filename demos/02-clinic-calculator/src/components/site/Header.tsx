"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { studio } from "@/content";
import Logo from "./Logo";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Мобильное меню: пункты появляются лесенкой (в духе React Bits StaggeredMenu)
  useGSAP(
    () => {
      if (!open) return;
      gsap.fromTo(
        ".m-item",
        { yPercent: 110, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.55, ease: "power3.out", stagger: 0.06 },
      );
    },
    { scope: panel, dependencies: [open] },
  );

  const overHero = pathname === "/" && !scrolled && !open;
  const isCalc = pathname.startsWith("/calculator");

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color,box-shadow] duration-300 ${
        overHero
          ? "bg-transparent text-ink"
          : "bg-bg/85 text-ink shadow-[0_1px_0_var(--line)] backdrop-blur-xl"
      }`}
    >
      <div className="container-x flex h-[72px] items-center justify-between gap-6 px-5 md:px-10">
        <Logo />

        <nav aria-label="Основная навигация" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-[15px] font-medium">
            {studio.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="opacity-80 transition-opacity hover:opacity-100">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a href={studio.contacts.phoneHref} className="hidden text-[15px] font-semibold md:inline">
            {studio.contacts.phone}
          </a>
          {!isCalc && (
            <Link href="/calculator" className="btn-primary hidden min-h-11 px-5 sm:inline-flex">
              {studio.ui.ctaShort}
            </Link>
          )}
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-current/20 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? studio.ui.close : studio.ui.menu}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3 w-5">
              <span className={`absolute left-0 h-[2px] w-full bg-current transition-transform duration-300 ${open ? "top-[5px] rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-[2px] w-full bg-current transition-transform duration-300 ${open ? "top-[5px] -rotate-45" : "top-[10px]"}`} />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        ref={panel}
        hidden={!open}
        className="fixed inset-x-0 top-[72px] bottom-0 overflow-y-auto bg-bg px-5 pt-8 pb-28 text-ink lg:hidden"
      >
        <nav aria-label="Мобильная навигация">
          <ul className="flex flex-col gap-1">
            {studio.nav.map((item, i) => (
              <li key={item.href} className="overflow-hidden">
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="m-item h-display flex items-baseline justify-between border-b border-line py-4 text-5xl"
                >
                  {item.label}
                  <span className="font-sans text-sm font-medium tracking-normal text-muted">0{i + 1}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="m-item mt-10 flex flex-col gap-3">
          <Link href="/calculator" onClick={() => setOpen(false)} className="btn-primary">
            {studio.ui.cta}
          </Link>
          <a href={studio.contacts.phoneHref} className="btn-ghost">
            {studio.contacts.phone}
          </a>
          <p className="mt-2 text-sm text-muted">{studio.contacts.hours}</p>
        </div>
      </div>
    </header>
  );
}
