import type { Metadata } from "next";
import Link from "next/link";
import { studio } from "@/content";

export const metadata: Metadata = {
  title: studio.seo.notFoundTitle,
  description: "Такой страницы нет. Вернитесь на главную или запишитесь онлайн.",
};

export default function NotFound() {
  return (
    <div className="section flex min-h-[80svh] items-center pt-28">
      <div className="container-x text-center">
        <p className="h-display text-[38vw] leading-[0.8] text-accent md:text-[260px]" aria-hidden="true">404</p>
        <h1 className="h-display mt-6 text-4xl md:text-6xl">Кажется, эту прядь мы уже отрезали</h1>
        <p className="mx-auto mt-5 max-w-[44ch] leading-relaxed text-muted">
          Страница не найдена или переехала. Зато свободные окна для записи на месте.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn-primary">На главную</Link>
          <Link href="/booking" className="btn-ghost">{studio.ui.bookNow}</Link>
        </div>
      </div>
    </div>
  );
}
