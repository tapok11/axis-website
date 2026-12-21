import type { Metadata } from "next";
import Link from "next/link";
import { market } from "@/config/markets";
import { text } from "@/content";

const P = text.privacy;

export const metadata: Metadata = {
  title: P.title,
  description: P.description,
};

export default function PrivacyPage() {
  return (
    <main id="main" className="px-5 py-12 md:py-20">
      <article className="mx-auto max-w-3xl">
        <nav aria-label={P.crumbs} className="text-sm text-muted">
          <ol className="flex gap-2">
            <li><Link href="/" className="underline-offset-4 hover:text-ink hover:underline">{P.home}</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">{P.heading}</li>
          </ol>
        </nav>
        <h1 className="h-display mt-6 text-4xl md:text-5xl">{P.heading}</h1>
        <p className="mt-4 text-sm text-muted">{P.note}</p>
        <div className="mt-10 space-y-8 leading-relaxed [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-semibold [&_p]:text-muted">
          {P.sections.map((sec) => (
            <section key={sec.h}>
              <h2>{sec.h}</h2>
              <p>{sec.p.replace("{law}", market.legal.privacyLawName)}</p>
            </section>
          ))}
        </div>
      </article>
    </main>
  );
}
