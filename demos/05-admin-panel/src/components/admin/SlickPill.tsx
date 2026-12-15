import type { CSSProperties, RefObject } from "react";

/**
 * Слой индикатора slickPill. Кладётся первым ребёнком в контейнер `position: relative`.
 * Не ловит клики (pointer-events: none) и лежит под кнопками (z-index: 0).
 * Ободок и заливка — два слоя с одинаковым clip-path, заливка на 1px меньше:
 * так обводка видна по всему контуру пилюли, а не только у краёв контейнера.
 */
export default function SlickPillIndicator({
  indicatorRef,
  radius = 14,
}: {
  indicatorRef: RefObject<HTMLDivElement | null>;
  /** Радиус скругления, px. 999 — полная «таблетка». */
  radius?: number;
}) {
  return (
    <div ref={indicatorRef} aria-hidden="true" className="slick-pill" style={{ "--rad": `${radius}px` } as CSSProperties}>
      <span className="slick-pill__ring" />
      <span className="slick-pill__fill" />
    </div>
  );
}
