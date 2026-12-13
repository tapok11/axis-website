import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content";
import Breadcrumbs from "@/components/site/Breadcrumbs";

export const metadata: Metadata = {
  title: site.seo.thanksTitle,
  description: "Your inquiry has been received. We reply by email within 2 hours during business hours.",
  robots: { index: false },
};

export default function ThanksPage() {
  return (
    <div className="section pt-28 md:pt-32">
      <div className="container-x">
        <Breadcrumbs items={[{ label: "Inquiry sent" }]} />
        <div className="mx-auto mt-10 max-w-xl rounded-3xl border border-line bg-surface p-8 text-center md:p-12">
          <p className="mx-auto grid size-16 place-items-center rounded-full bg-accent text-3xl text-accent-ink" aria-hidden="true">✓</p>
          <h1 className="h-display mt-6 text-3xl md:text-4xl">Thank you — we’ve got your inquiry</h1>
          <p className="mt-5 leading-relaxed text-muted">
            We’ll email you <strong className="text-ink">within 2 hours</strong> during business hours (CET), ask a few questions and show you a demo for your niche.
          </p>
          <p className="mt-3 leading-relaxed text-muted">Meanwhile, try the demos: book a salon slot, estimate a treatment or rate the review bot.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link href="/#demos" className="btn-primary">{site.ui.demosCta}</Link>
            <Link href="/" className="btn-ghost">Back to home</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
