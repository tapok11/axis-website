"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Мягкое появление блока при прокрутке.
 * Лёгкая версия: IntersectionObserver + CSS-переход, без пересчёта раскладки на каждом кадре.
 * Без JS и при prefers-reduced-motion блок сразу виден.
 */
export default function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return; // уже на экране — не прячем
    el.classList.add("reveal-wait");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.style.transitionDelay = `${delay}s`;
        el.classList.remove("reveal-wait");
        io.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px" },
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
