import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content";

export const metadata: Metadata = {
  title: site.seo.notFoundTitle,
  description: "This page doesn’t exist. Go back home or explore our live demos.",
};

export default function NotFound() {
  return (
    <div className="section flex min-h-[80svh] items-center pt-28">
      <div className="container-x text-center">
        <p className="h-display text-[34vw] leading-[0.8] text-accent md:text-[220px]" aria-hidden="true">404</p>
        <h1 className="h-display mt-8 text-3xl md:text-5xl">This page fell off its axis</h1>
        <p className="mx-auto mt-5 max-w-[44ch] leading-relaxed text-muted">The page was not found or has moved. All the live demos are still where they should be.</p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn-primary">Back to home</Link>
          <Link href="/#demos" className="btn-ghost">{site.ui.demosCta}</Link>
        </div>
      </div>
    </div>
  );
}
