import type { Metadata } from "next";
import Link from "next/link";
import { studio, t } from "@/content";

export const metadata: Metadata = {
  title: studio.seo.notFoundTitle,
  description: t.notFound.metaDescription,
};

export default function NotFound() {
  return (
    <div className="section flex min-h-[80svh] items-center pt-28">
      <div className="container-x text-center">
        <p className="h-display text-[38vw] leading-[0.8] text-accent md:text-[260px]" aria-hidden="true">404</p>
        <h1 className="h-display mt-6 text-4xl md:text-6xl">{t.notFound.title}</h1>
        <p className="mx-auto mt-5 max-w-[44ch] leading-relaxed text-muted">
          {t.notFound.text}
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn-primary">{t.toHome}</Link>
          <Link href="/booking" className="btn-ghost">{studio.ui.bookNow}</Link>
        </div>
      </div>
    </div>
  );
}
