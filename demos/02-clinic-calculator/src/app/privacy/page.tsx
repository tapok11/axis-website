import type { Metadata } from "next";
import { market } from "@/config/markets";
import { studio, t, fill } from "@/content";
import Breadcrumbs from "@/components/site/Breadcrumbs";

export const metadata: Metadata = {
  title: studio.seo.privacyTitle,
  description: fill(t.privacy.metaDescription, { brand: studio.brand.name }),
};

export default function PrivacyPage() {
  const { brand, contacts } = studio;
  const vars = { brand: brand.name, address: contacts.address, law: market.legal.privacyLawName, phone: contacts.phone };
  return (
    <div className="section pt-28 md:pt-32">
      <article className="container-x max-w-3xl">
        <Breadcrumbs items={[{ label: t.privacy.title }]} />
        <h1 className="h-display mt-6 text-5xl md:text-6xl">{t.privacy.title}</h1>
        <p className="mt-4 text-sm text-muted">{t.privacy.note}</p>

        <div className="mt-10 space-y-8 leading-relaxed [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-semibold [&_li]:ml-5 [&_li]:list-disc [&_p]:text-muted [&_li]:text-muted">
          {t.privacy.sections.map((sec) => (
            <section key={sec.h}>
              <h2>{sec.h}</h2>
              {sec.p && <p>{fill(sec.p, vars)}</p>}
              {sec.list && (
                <ul>
                  {sec.list.map((li) => (
                    <li key={li}>{fill(li, vars)}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </article>
    </div>
  );
}
