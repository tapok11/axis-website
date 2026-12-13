import type { Metadata } from "next";
import Link from "next/link";
import { studio, t, fill } from "@/content";
import Breadcrumbs from "@/components/site/Breadcrumbs";

export const metadata: Metadata = {
  title: studio.seo.thanksTitle,
  description: t.thanks.metaDescription,
  robots: { index: false },
};

export default function ThanksPage() {
  return (
    <div className="section pt-28 md:pt-32">
      <div className="container-x">
        <Breadcrumbs items={[{ label: t.thanks.crumb }]} />
        <div className="card mx-auto mt-10 max-w-xl p-8 text-center md:p-12">
          <p className="h-display text-6xl text-accent" aria-hidden="true">✦</p>
          <h1 className="h-display mt-4 text-5xl">{t.thanks.title}</h1>
          <p className="mt-5 leading-relaxed text-muted">
            {t.thanks.textBefore}<strong className="text-ink">{t.thanks.textStrong}</strong>{fill(t.thanks.textAfter, { hours: studio.contacts.hours.toLowerCase() })}
          </p>
          <p className="mt-3 leading-relaxed text-muted">{t.thanks.noWait}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link href="/booking" className="btn-primary">{studio.ui.bookNow}</Link>
            <Link href="/" className="btn-ghost">{t.toHome}</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
