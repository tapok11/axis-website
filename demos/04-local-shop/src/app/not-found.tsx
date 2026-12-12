import type { Metadata } from "next";
import Link from "next/link";
import { shop } from "@/content";

export const metadata: Metadata = {
  title: shop.seo.notFoundTitle,
  description: "Такой страницы нет. Вернитесь в каталог кондитерской.",
};

export default function NotFound() {
  return (
    <div className="grid min-h-[70dvh] place-items-center px-5 py-16">
      <div className="max-w-md text-center">
        <p aria-hidden="true" className="font-[family-name:var(--font-display)] text-[120px] font-bold leading-none text-accent">404</p>
        <h1 className="mt-4 text-3xl font-semibold">Этот десерт уже разобрали</h1>
        <p className="mt-3 text-muted">Страница не найдена. Зато на витрине ещё много вкусного.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn-primary">На главную</Link>
          <Link href="/#catalog" className="btn-ghost">В каталог</Link>
        </div>
      </div>
    </div>
  );
}
