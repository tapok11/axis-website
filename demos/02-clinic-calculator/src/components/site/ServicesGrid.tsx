import Link from "next/link";
import { studio, t } from "@/content";
import { formatPrice } from "@/lib/format";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";

export default function ServicesGrid() {
  return (
    <section id="services" aria-labelledby="services-title" className="section">
      <div className="container-x">
        <SectionHead eyebrow={t.sections.services.eyebrow} title={t.sections.services.title} />
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {studio.services.map((s, i) => (
            <li key={s.id}>
              <Reveal delay={(i % 3) * 0.06} className="card group flex h-full flex-col justify-between gap-8 p-6 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-accent/40 md:p-7">
                <div>
                  <h3 className="text-xl font-semibold tracking-[-0.02em]">{s.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
                </div>
                <div className="flex items-end justify-between gap-4">
                  <p className="text-lg font-semibold">{formatPrice(s.priceFrom)}</p>
                  {s.calcId && (
                    <Link href={`/calculator?t=${s.calcId}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent" aria-label={`${t.sections.services.calc}: ${s.name}`}>
                      {t.sections.services.calc} <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
                    </Link>
                  )}
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted">{studio.ui.pricesNote}</p>
      </div>
    </section>
  );
}
