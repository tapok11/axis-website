import Link from "next/link";
import { site } from "@/content";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

/** Тарифы: что входит, от чего зависит цена, что платится отдельно и как платить. */
export default function Pricing() {
  const { pricing, ui } = site;
  return (
    <section id="pricing" aria-labelledby="price-title" className="section bg-surface">
      <div className="container-x">
        <SectionHead id="price-title" eyebrow="Цены" title={pricing.title} text={pricing.text} />

        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-6">
          {pricing.plans.map((p, i) => (
            // 5 тарифов: 3 в первом ряду и 2 пошире во втором (на планшете — последний на всю ширину)
            <li
              key={p.id}
              className={`h-full ${i < 3 ? "xl:col-span-2" : "xl:col-span-3"} ${i === pricing.plans.length - 1 && pricing.plans.length % 2 ? "md:col-span-2" : ""}`}
            >
              <Reveal
                delay={i * 0.06}
                className={`flex h-full flex-col rounded-3xl border bg-bg p-6 ${p.featured ? "border-accent/60" : "border-line"}`}
              >
                <h3 className="text-lg font-semibold leading-snug">{p.title}</h3>
                <p className="mt-1 text-sm text-muted">{p.who}</p>
                <p className="h-display mt-6 text-[28px] text-accent">{p.price}</p>
                <p className="mt-1 text-sm text-muted">{p.priceNote}</p>
                <p className="mt-6 text-sm font-semibold">Что входит:</p>
                <ul className="mt-3 flex-1 space-y-2.5 text-[15px] leading-snug">
                  {p.includes.map((it) => (
                    <li key={it} className="flex gap-2.5">
                      <span aria-hidden="true" className="mt-0.5 shrink-0 text-accent">✓</span>
                      {it}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 rounded-2xl bg-surface-2 px-4 py-3 text-sm leading-relaxed">
                  <span className="font-semibold">От чего зависит цена: </span>
                  <span className="text-muted">{p.dependsOn}</span>
                </p>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mt-4 rounded-3xl border border-line bg-bg p-6 md:p-8">
          <h3 className="text-lg font-semibold md:text-xl">{pricing.comparison.title}</h3>
          <p className="mt-3 max-w-[70ch] text-[15px] leading-relaxed text-muted">{pricing.comparison.text}</p>

          <div className="mt-6" role="table" aria-label={pricing.comparison.title}>
            <div
              role="row"
              className="hidden gap-4 border-b border-line pb-3 text-sm text-muted md:grid md:grid-cols-[1.5fr_1fr_1fr_1fr]"
            >
              <span role="columnheader">Задача</span>
              <span role="columnheader">{pricing.comparison.columns.freelance}</span>
              <span role="columnheader">{pricing.comparison.columns.studio}</span>
              <span role="columnheader" className="font-semibold text-accent">{pricing.comparison.columns.axis}</span>
            </div>
            {pricing.comparison.rows.map((r) => (
              <div
                key={r.task}
                role="row"
                className="grid grid-cols-2 gap-x-4 gap-y-3 border-b border-line py-5 last:border-b-0 md:grid-cols-[1.5fr_1fr_1fr_1fr] md:items-center md:py-4"
              >
                <span role="rowheader" className="col-span-2 font-medium md:col-span-1">{r.task}</span>
                <span role="cell" className="text-[15px]">
                  <span className="block text-xs text-muted md:hidden">{pricing.comparison.columns.freelance}</span>
                  {r.freelance}
                </span>
                <span role="cell" className="text-[15px]">
                  <span className="block text-xs text-muted md:hidden">{pricing.comparison.columns.studio}</span>
                  {r.studio}
                </span>
                <span role="cell" className="col-span-2 rounded-2xl bg-accent-soft px-4 py-2.5 text-[15px] font-semibold text-accent md:col-span-1 md:justify-self-start">
                  <span className="mr-2 text-xs font-normal text-muted md:hidden">{pricing.comparison.columns.axis}:</span>
                  {r.axis}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-5 text-sm leading-relaxed text-muted">{pricing.comparison.note}</p>
        </Reveal>

        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          <Reveal className="rounded-3xl border border-line bg-bg p-6 md:p-7">
            <h3 className="text-lg font-semibold">{pricing.why.title}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">{pricing.why.text}</p>
          </Reveal>
          <Reveal delay={0.06} className="rounded-3xl border border-line bg-bg p-6 md:p-7">
            <h3 className="text-lg font-semibold">{pricing.extras.title}</h3>
            <dl className="mt-3 space-y-3 text-[15px] leading-snug">
              {pricing.extras.items.map((x) => (
                <div key={x.name}>
                  <dt className="font-medium">{x.name}</dt>
                  <dd className="text-muted">{x.cost}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={0.12} className="flex flex-col rounded-3xl border border-line bg-bg p-6 md:p-7">
            <h3 className="text-lg font-semibold">{pricing.payment.title}</h3>
            <ul className="mt-3 flex-1 space-y-2.5 text-[15px] leading-snug">
              {pricing.payment.items.map((it) => (
                <li key={it} className="flex gap-2.5">
                  <span aria-hidden="true" className="mt-0.5 shrink-0 text-accent">→</span>
                  <span className="text-muted">{it}</span>
                </li>
              ))}
            </ul>
            <Link href="/#contact" className="btn-primary mt-6 self-start">
              {ui.cta} <span className="btn-arrow" aria-hidden="true">→</span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
