import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Страница не найдена — Axis Автопилот",
  description: "Такой страницы в панели нет. Вернитесь в обзор Автопилота.",
};

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-dvh place-items-center px-5">
      <div className="max-w-md text-center">
        <p aria-hidden="true" className="text-[120px] font-bold leading-none tracking-[-0.06em] text-accent">404</p>
        <h1 className="mt-4 text-3xl font-semibold tracking-[-0.03em]">Автопилот такого маршрута не знает</h1>
        <p className="mt-3 text-muted">Страница не найдена. Все разделы панели доступны из обзора.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn-primary">В обзор панели</Link>
          <Link href="/#reviews" className="btn-ghost">Бот отзывов</Link>
        </div>
      </div>
    </main>
  );
}
