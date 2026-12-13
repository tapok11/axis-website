"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Мягкое появление блока при прокрутке.
 * Лёгкая версия: IntersectionObserver + CSS-переход, без пересчёта раскладки на каждом кадре.
 * Без JS и при prefers-reduced-motion блок сразу виден.
 *
 * Переход по якорю («Обсудить проект», пункты меню, /#contact с другой страницы):
 * целевая секция и всё, что выше неё, показываются сразу, без анимации,
 * чтобы блок не «зависал» полупрозрачным, пока идёт плавный скролл.
 */

/** Показать блок мгновенно, без перехода. */
function showNow(el: HTMLElement) {
  el.style.transition = "none";
  el.style.transitionDelay = "0s";
  el.classList.remove("reveal-wait");
  void el.offsetHeight; // применить без анимации
  requestAnimationFrame(() => {
    el.style.transition = "";
  });
}

/** Нижняя граница секции из якоря в координатах окна, или null. */
function hashTargetBottom(hash: string): number | null {
  const id = decodeURIComponent(hash.replace(/^#/, ""));
  if (!id) return null;
  const target = document.getElementById(id);
  return target ? target.getBoundingClientRect().bottom : null;
}

/** Показать все ещё скрытые блоки до конца секции из якоря включительно. */
function revealUpToHash(hash: string) {
  const bottom = hashTargetBottom(hash);
  if (bottom === null) return;
  document.querySelectorAll<HTMLElement>(".reveal-wait").forEach((el) => {
    if (el.getBoundingClientRect().top <= bottom) showNow(el);
  });
}

let anchorsHooked = false;
function hookAnchors() {
  if (anchorsHooked) return;
  anchorsHooked = true;
  // capture: срабатывает раньше, чем Next.js и Lenis начнут прокрутку
  document.addEventListener(
    "click",
    (e) => {
      const a = (e.target as Element | null)?.closest?.("a[href*='#']") as HTMLAnchorElement | null;
      if (!a) return;
      const url = new URL(a.href, location.href);
      if (url.pathname === location.pathname && url.hash) revealUpToHash(url.hash);
    },
    true,
  );
  window.addEventListener("hashchange", () => revealUpToHash(location.hash));
}

export default function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    hookAnchors();
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight) return; // уже на экране — не прячем
    // Открыли страницу по ссылке с якорем: всё до целевой секции не прячем
    const hashBottom = location.hash ? hashTargetBottom(location.hash) : null;
    if (hashBottom !== null && top <= hashBottom) return;
    el.classList.add("reveal-wait");
    const io = new IntersectionObserver(
      ([entry]) => {
        // Пролетели блок быстрым скроллом (он уже выше экрана) — тоже показываем
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return;
        el.style.transitionDelay = `${delay}s`;
        el.classList.remove("reveal-wait");
        io.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);
  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}
