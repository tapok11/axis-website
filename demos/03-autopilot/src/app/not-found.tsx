import type { Metadata } from "next";
import Link from "next/link";
import { text } from "@/data/demo";

export const metadata: Metadata = {
  title: text.notFound.title,
  description: text.notFound.description,
};

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-dvh place-items-center px-5">
      <div className="max-w-md text-center">
        <p aria-hidden="true" className="text-[120px] font-bold leading-none tracking-[-0.06em] text-accent">404</p>
        <h1 className="mt-4 text-3xl font-semibold tracking-[-0.03em]">{text.notFound.heading}</h1>
        <p className="mt-3 text-muted">{text.notFound.text}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn-primary">{text.notFound.home}</Link>
          <Link href="/#reviews" className="btn-ghost">{text.notFound.bot}</Link>
        </div>
      </div>
    </main>
  );
}
