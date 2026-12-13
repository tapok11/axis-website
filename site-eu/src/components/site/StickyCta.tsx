"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/content";
import { hasMessengers } from "@/lib/contacts";
import { MessengerIcons } from "./Messengers";
import { BANNER_EVENT } from "@/lib/consent";

/**
 * Sticky mobile bar: WhatsApp / Telegram in one tap + inquiry button.
 * Hidden while the form is visible and while the cookie banner is open.
 */
export default function StickyCta() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [covered, setCovered] = useState(false);
  const [banner, setBanner] = useState(false);

  useEffect(() => {
    const on = (e: Event) => setBanner(Boolean((e as CustomEvent<boolean>).detail));
    window.addEventListener(BANNER_EVENT, on);
    return () => window.removeEventListener(BANNER_EVENT, on);
  }, []);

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

  const visible = (!isHome || scrolled) && !covered && !banner;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 p-3 pb-[max(12px,env(safe-area-inset-bottom))] transition-[transform,opacity] duration-300 md:hidden ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"
      }`}
      inert={!visible}
    >
      <div className="flex items-center gap-2 rounded-full bg-surface/90 p-1.5 shadow-[0_12px_40px_-12px_rgb(0_0_0/0.6)] ring-1 ring-line backdrop-blur-xl">
        {hasMessengers ? (
          <MessengerIcons />
        ) : (
          <span className="pl-3.5 text-sm leading-tight text-muted">{site.contact.responsePromise}</span>
        )}
        <Link href="/#contact" className={`btn-primary ml-auto ${hasMessengers ? "flex-1 px-4" : ""}`}>
          {site.ui.cta}
        </Link>
      </div>
    </div>
  );
}
