import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import { contacts, legalInfo } from "@/lib/contacts";

export const metadata: Metadata = {
  title: site.seo.legalTitle,
  description: `Legal notice (Impressum) of ${site.brand.name}: provider details, contact and responsibility for content.`,
  openGraph: { title: site.seo.legalTitle, type: "article" },
};

const link = "text-ink underline underline-offset-2";

/**
 * Legal Notice / Impressum (EU transparency, § 5 DDG in Germany).
 * Owner, address and VAT ID: see legalInfo in src/lib/contacts.ts.
 */
export default function LegalPage() {
  return (
    <div className="section pt-28 md:pt-32">
      <article className="container-x max-w-3xl">
        <Breadcrumbs items={[{ label: "Legal Notice" }]} />
        <h1 className="h-display mt-6 text-[34px] [hyphens:none] [word-break:normal] sm:text-5xl md:text-6xl">Legal Notice</h1>
        <p className="mt-4 text-sm text-muted">Impressum · Information pursuant to EU transparency requirements</p>

        <div className="mt-10 space-y-8 leading-relaxed [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-semibold [&_p]:text-muted">
          <section aria-labelledby="l1">
            <h2 id="l1">Service provider</h2>
            <dl className="grid gap-x-8 gap-y-3 rounded-3xl border border-line bg-surface p-6 sm:grid-cols-[auto_1fr]">
              <dt className="text-sm text-muted">Studio</dt>
              <dd>{site.brand.name}</dd>
              <dt className="text-sm text-muted">Owner</dt>
              <dd>{legalInfo.owner}</dd>
              <dt className="text-sm text-muted">Address</dt>
              <dd>{legalInfo.address}</dd>
              <dt className="text-sm text-muted">Email</dt>
              <dd>{contacts.email ? <a href={contacts.email.url} className={link}>{contacts.email.label}</a> : legalInfo.email}</dd>
              {legalInfo.vatId && (
                <>
                  <dt className="text-sm text-muted">VAT / registration</dt>
                  <dd>{legalInfo.vatId}</dd>
                </>
              )}
            </dl>
          </section>
          <section aria-labelledby="l2">
            <h2 id="l2">Responsible for content</h2>
            <p>{legalInfo.owner}, address as above.</p>
          </section>
          <section aria-labelledby="l3">
            <h2 id="l3">Online dispute resolution</h2>
            <p>
              We are not obliged and not willing to participate in dispute resolution proceedings before a consumer arbitration board. Our services are
              aimed at businesses.
            </p>
          </section>
          <section aria-labelledby="l4">
            <h2 id="l4">Liability for content and links</h2>
            <p>
              We prepare the content of this site with care but cannot guarantee that it is complete, accurate or up to date. The live demos linked on
              this site run on sample data and do not represent real businesses. We are not responsible for the content of external websites linked from
              this site; the respective operators are responsible for them.
            </p>
          </section>
          <section aria-labelledby="l5">
            <h2 id="l5">Privacy</h2>
            <p>
              How we handle personal data is described in our <Link href="/privacy" className={link}>Privacy Policy</Link>.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
