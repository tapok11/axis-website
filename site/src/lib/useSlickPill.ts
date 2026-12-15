"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

/** Внутренние отступы индикатора от краёв контейнера, px: clipPath: inset(t r b l). */
type Edges = { t: number; r: number; b: number; l: number };

type Options = {
  /** Индекс элемента с атрибутом `data-slick-item`, под которым стоит индикатор. null — индикатор скрыт. */
  index: number | null;
  /** Ведущий край, с. */
  fast?: number;
  /** Догоняющий край, с. */
  slow?: number;
};

const EASE = "power3.out";

/**
 * «Жидкий» индикатор slickPill: один абсолютный слой на весь контейнер,
 * видимая часть вырезается через clip-path: inset(t r b l round …).
 * Ведущий край (по направлению движения) едет быстрее, догоняющий — медленнее,
 * поэтому индикатор «перетекает». Вертикальные края учитываются так же —
 * для рядов, которые переносятся на вторую строку.
 *
 * Разметка: контейнер `position: relative` + <SlickPillIndicator /> внутри,
 * у элементов — `data-slick-item` и `position: relative; z-index: 1`.
 */
export function useSlickPill<C extends HTMLElement = HTMLElement>({ index, fast = 0.32, slow = 0.55 }: Options) {
  const containerRef = useRef<C>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const edges = useRef<Edges>({ t: 0, r: 0, b: 0, l: 0 });
  const shown = useRef(false);
  const current = useRef<number | null>(null);
  const reduced = useRef(false);

  // Хук лежит в ref, чтобы эффекты ниже не перезапускались на каждый рендер.
  const api = useRef({
    render() {
      const el = indicatorRef.current;
      if (!el) return;
      const e = edges.current;
      el.style.setProperty("--t", `${e.t}px`);
      el.style.setProperty("--r", `${e.r}px`);
      el.style.setProperty("--b", `${e.b}px`);
      el.style.setProperty("--l", `${e.l}px`);
    },
    measure(i: number): Edges | null {
      const box = containerRef.current;
      const item = box?.querySelectorAll<HTMLElement>("[data-slick-item]")[i];
      if (!box || !item) return null;
      const c = box.getBoundingClientRect();
      const r = item.getBoundingClientRect();
      if (!c.width || !r.width) return null; // контейнер скрыт (например, меню на мобильном)
      return { t: r.top - c.top, l: r.left - c.left, r: c.right - r.right, b: c.bottom - r.bottom };
    },
    /** Мгновенно: старт, ресайз, reduced motion. */
    snap(i: number) {
      const to = api.current.measure(i);
      if (!to) return;
      gsap.killTweensOf(edges.current);
      Object.assign(edges.current, to);
      api.current.render();
    },
    move(i: number | null, fastD: number, slowD: number) {
      const el = indicatorRef.current;
      current.current = i;
      if (!el) return;

      if (i === null) {
        shown.current = false;
        gsap.to(el, { opacity: 0, duration: reduced.current ? 0 : 0.2, ease: EASE, overwrite: "auto" });
        return;
      }

      const to = api.current.measure(i);
      if (!to) return;

      // Первое появление — сразу на месте, без прыжка из угла.
      if (!shown.current || reduced.current) {
        api.current.snap(i);
        shown.current = true;
        gsap.to(el, { opacity: 1, duration: reduced.current ? 0 : 0.2, ease: EASE, overwrite: "auto" });
        return;
      }

      const st = { ...edges.current };
      const common = { ease: EASE, overwrite: "auto" as const, onUpdate: api.current.render };
      const right = to.l > st.l;
      const down = to.t > st.t;
      // Вправо: правый край ведёт, левый догоняет. Влево — наоборот.
      gsap.to(edges.current, { r: to.r, duration: right ? fastD : slowD, ...common });
      gsap.to(edges.current, { l: to.l, duration: right ? slowD : fastD, ...common });
      // Вниз (перенос на следующую строку): ведёт нижний край. Вверх — верхний.
      gsap.to(edges.current, { b: to.b, duration: down ? fastD : slowD, ...common });
      gsap.to(edges.current, { t: to.t, duration: down ? slowD : fastD, ...common });
    },
  });

  // prefers-reduced-motion: переходы мгновенные.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => (reduced.current = mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Стартовая позиция и смена активного элемента. useLayoutEffect — до отрисовки, без мигания.
  useLayoutEffect(() => {
    api.current.move(index, fast, slow);
  }, [index, fast, slow]);

  // Пересчёт при изменении размеров контейнера, элементов, окна и после загрузки шрифтов.
  useEffect(() => {
    const box = containerRef.current;
    const state = edges.current;
    if (!box) return;
    const resnap = () => {
      if (current.current === null) return;
      if (!shown.current) return api.current.move(current.current, 0, 0);
      api.current.snap(current.current);
    };
    const ro = new ResizeObserver(resnap);
    ro.observe(box);
    box.querySelectorAll("[data-slick-item]").forEach((n) => ro.observe(n));
    window.addEventListener("resize", resnap);
    document.fonts?.ready.then(resnap).catch(() => {});
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", resnap);
      gsap.killTweensOf(state);
    };
  }, []);

  return { containerRef, indicatorRef };
}
