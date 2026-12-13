"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { site } from "@/content";
import Logo from "./Logo";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Header() {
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

  useGSAP(
    () => {
      if (!open) return;
      gsap.fromTo(".m-item", { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.55, ease: "power3.out", stagger: 0.06 });
    },
    { scope: panel, dependencies: [open] },
  );

  const close = () => setOpen(false);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50"
    >
      {/* Blur lives on its own layer: backdrop-filter on <header> would trap the fixed mobile menu inside the 72px bar */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 -z-10 transition-[background-color,box-shadow] duration-300 ${
          open ? "bg-bg shadow-[0_1px_0_var(--line)]" : scrolled ? "bg-bg/80 shadow-[0_1px_0_var(--line)] backdrop-blur-xl" : "bg-transparent"
        }`}
      />
      <div className="container-x flex h-[72px] items-center justify-between gap-6 px-5 md:px-10">
        <Logo onClick={close} />
        <nav aria-label="Main navigation" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-[15px] font-medium">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-muted transition-colors hover:text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>
          <Link href="/#contact" className="btn-primary hidden min-h-11 px-5 sm:inline-flex">
            {site.ui.cta}
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3 w-5">
              <span className={`absolute left-0 h-[2px] w-full bg-current transition-transform duration-300 ${open ? "top-[5px] rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-[2px] w-full bg-current transition-transform duration-300 ${open ? "top-[5px] -rotate-45" : "top-[10px]"}`} />
            </span>
          </button>
        </div>
      </div>

      <div id="mobile-menu" ref={panel} hidden={!open} className="fixed inset-x-0 top-[72px] bottom-0 overflow-y-auto bg-bg px-5 pt-6 pb-28 lg:hidden">
        <nav aria-label="Mobile navigation">
          <ul className="flex flex-col">
            {site.nav.map((item, i) => (
              <li key={item.href} className="overflow-hidden">
                <Link href={item.href} onClick={close} className="m-item h-display flex items-baseline justify-between border-b border-line py-4 text-3xl">
                  {item.label}
                  <span className="font-sans text-sm font-medium tracking-normal text-muted">0{i + 1}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="m-item mt-10">
          <Link href="/#contact" onClick={close} className="btn-primary w-full">
            {site.ui.cta}
          </Link>
          <p className="mt-3 text-center text-sm text-muted">{site.contact.responsePromise}</p>
        </div>
        <div className="m-item mt-10">
          <LanguageSwitcher inline />
        </div>
      </div>
    </header>
  );
}
