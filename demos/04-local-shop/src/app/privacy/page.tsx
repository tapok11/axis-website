import type { Metadata } from "next";
import Link from "next/link";
import { market } from "@/config/markets";
import { fill, shop, ui } from "@/content";
import Breadcrumbs from "@/components/shop/Breadcrumbs";

const P = ui.privacy;

export const metadata: Metadata = {
  title: shop.seo.privacyTitle,
  description: fill(P.description, { name: shop.brand.name }),
};

export default function PrivacyPage() {
  const vars = { name: shop.brand.name, address: shop.contacts.address, law: market.legal.privacyLawName };
  return (
    <div className="section pt-8 md:pt-12">
      <article className="container-x max-w-3xl">
        <Breadcrumbs current={P.title} />
        <h1 className="h-display mt-5 text-[32px] sm:text-5xl md:text-6xl">{P.title}</h1>
        <p className="mt-4 text-sm text-muted">{P.edition}</p>
        <div className="mt-10 space-y-8 leading-relaxed [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-semibold [&_li]:ml-5 [&_li]:list-disc [&_li]:text-muted [&_p]:text-muted">
          {P.sections.map((sec) => (
            <section key={sec.h}>
              <h2>{sec.h}</h2>
              {sec.p && <p>{fill(sec.p, vars)}</p>}
              {sec.list && (
                <ul>
                  {sec.list.map((li) => (
                    <li key={li}>{li}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
        <Link href="/" className="btn-ghost mt-10">{ui.toHome}</Link>
      </article>
    </div>
  );
}
