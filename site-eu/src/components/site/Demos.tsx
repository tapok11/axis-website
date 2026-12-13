import { site } from "@/content";
import { demoUrl, salonNoteOn } from "@/lib/demos";
import { DemoMockup } from "./Mockups";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

/** Live demos instead of invented case studies. */
export default function Demos() {
  return (
    <section id="demos" aria-labelledby="demos-title" className="section">
      <div className="container-x">
        <SectionHead
          id="demos-title"
          eyebrow="Live demos"
          title="Not screenshots — websites that actually work"
          text="Instead of borrowed logos and invented testimonials: live demos on our engine. Open one, book a slot, fill a cart, estimate a price, rate the review bot."
        />
        <div className="space-y-24 md:space-y-32">
          {site.demos.map((d, i) => (
            <article key={d.id} id={`demo-${d.id}`} aria-labelledby={`demo-${d.id}-title`} className="scroll-mt-28 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <Reveal className={i % 2 ? "lg:order-2" : ""}>
                {(() => {
                  // Картинка-превью тоже открывает демку (у салона — барбершоп, там запись работает полностью).
                  // Для клавиатуры и экранных чтецов это дубль кнопки справа, поэтому скрыт от них.
                  const main = d.links.find((l) => l.env === "barber") ?? d.links[0];
                  const href = main && demoUrl(main.env);
                  return href ? (
                    <a href={href} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true" className="block cursor-pointer transition-transform duration-300 hover:-translate-y-1">
                      <DemoMockup kind={d.mockup} />
                    </a>
                  ) : (
                    <DemoMockup kind={d.mockup} />
                  );
                })()}
              </Reveal>
              <Reveal delay={0.1}>
                <p className="flex items-center gap-3 text-sm font-semibold text-muted">
                  <span className="font-[family-name:var(--font-display)] text-accent">{d.number}</span>
                  <span aria-hidden="true" className="h-px w-8 bg-line" />
                  {d.kind}
                </p>
                <h3 id={`demo-${d.id}-title`} className="h-display mt-4 text-[26px] md:text-4xl">{d.title}</h3>
                <p className="mt-5 leading-relaxed text-muted">{d.text}</p>
                <p className="mt-7 text-sm font-semibold">What really works:</p>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {d.works.map((w) => (
                    <li key={w} className="flex gap-2.5 rounded-2xl bg-surface p-3.5 text-sm leading-snug">
                      <span aria-hidden="true" className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent text-xs font-bold text-accent-ink">✓</span>
                      {w}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  {d.links.map((l, j) => {
                    const href = demoUrl(l.env);
                    const cls = j === 0 ? "btn-primary" : "btn-ghost";
                    return href ? (
                      <a key={l.env} href={href} target="_blank" rel="noopener noreferrer" className={cls}>
                        {l.label} <span className="btn-arrow" aria-hidden="true">↗</span>
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ) : (
                      <span key={l.env} className={`${cls} cursor-default opacity-60`} title="The link will appear once the demo is published">
                        {l.label} · soon
                      </span>
                    );
                  })}
                </div>
                {(site.demoLangLabel || (d.id === "beauty" && salonNoteOn)) && (
                  <ul className="mt-3 space-y-1 text-xs leading-relaxed text-muted">
                    {site.demoLangLabel && (
                      <li className="flex gap-2">
                        <span aria-hidden="true">ⓘ</span>
                        {site.demoLangLabel}
                      </li>
                    )}
                    {d.id === "beauty" && salonNoteOn && (
                      <li className="flex gap-2">
                        <span aria-hidden="true">ⓘ</span>
                        {site.salonNote}
                      </li>
                    )}
                  </ul>
                )}
                <p className="mt-4 flex gap-2.5 text-sm leading-relaxed text-muted">
                  <span aria-hidden="true" className="shrink-0 text-accent">↳</span>
                  <span>
                    <span className="font-semibold text-ink">Try this: </span>
                    {d.scenario}
                  </span>
                </p>
              </Reveal>
            </article>
          ))}
        </div>
        <p className="mt-20 flex max-w-3xl gap-3 rounded-2xl border border-line p-5 text-sm leading-relaxed text-muted">
          <span aria-hidden="true" className="shrink-0 text-accent">ⓘ</span>
          {site.demosNote}
        </p>
      </div>
    </section>
  );
}
