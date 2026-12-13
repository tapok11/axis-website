import type { Metadata } from "next";
import Link from "next/link";
import { shop, ui } from "@/content";

export const metadata: Metadata = {
  title: shop.seo.notFoundTitle,
  description: ui.notFound.description,
};

export default function NotFound() {
  return (
    <div className="grid min-h-[70dvh] place-items-center px-5 py-16">
      <div className="max-w-md text-center">
        <p aria-hidden="true" className="font-[family-name:var(--font-display)] text-[120px] font-bold leading-none text-accent">404</p>
        <h1 className="mt-4 text-3xl font-semibold">{ui.notFound.title}</h1>
        <p className="mt-3 text-muted">{ui.notFound.text}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn-primary">{ui.toHome}</Link>
          <Link href="/#catalog" className="btn-ghost">{ui.notFound.catalog}</Link>
        </div>
      </div>
    </div>
  );
}
