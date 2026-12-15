import { site } from "@/content";
import { demoUrl } from "@/lib/demos";
import { DemoMockup } from "./Mockups";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

/** Живые демки вместо выдуманных кейсов. */
export default function Demos() {
  return (
    <section id="demos" aria-labelledby="demos-title" className="section">
      <div className="container-x">
        <SectionHead
          id="demos-title"
          eyebrow="Живые демо"
          title="Не картинки, а сайты, которые работают"
          text="Интерактивные прототипы рабочих решений студии, по одному на каждую нишу. Откройте с телефона и попробуйте как клиент: запишитесь, соберите корзину, посчитайте цену, поставьте оценку боту."
        />
        <div className="space-y-24 md:space-y-32">
          {site.demos.filter((d) => !d.hideWithoutUrl || demoUrl(d.links[0].env)).map((d, i) => (
            <article key={d.id} aria-labelledby={`demo-${d.id}`} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <Reveal className={i % 2 ? "lg:order-2" : ""}>
                <DemoMockup kind={d.mockup} />
              </Reveal>
              <Reveal delay={0.1}>
                <p className="flex items-center gap-3 text-sm font-semibold text-muted">
                  <span className="font-[family-name:var(--font-display)] text-accent">{d.number}</span>
                  <span aria-hidden="true" className="h-px w-8 bg-line" />
                  {d.kind}
                </p>
                <h3 id={`demo-${d.id}`} className="h-display mt-4 text-[26px] md:text-4xl">{d.title}</h3>
                <p className="mt-5 leading-relaxed text-muted">{d.text}</p>
                <p className="mt-7 text-sm font-semibold">Что получает бизнес:</p>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {d.works.map((w) => (
                    <li key={w} className="flex gap-2.5 rounded-2xl bg-surface p-3.5 text-sm leading-snug">
                      <span aria-hidden="true" className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent text-xs font-bold text-accent-ink">✓</span>
                      {w}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 rounded-2xl border border-line p-4 md:p-5">
                  <p className="text-[15px] font-semibold">{d.objection.q}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{d.objection.a}</p>
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  {d.links.map((l, j) => {
                    const href = demoUrl(l.env);
                    const cls = j === 0 ? "btn-primary" : "btn-ghost";
                    return href ? (
                      <a key={l.env} href={href} target="_blank" rel="noopener noreferrer" className={cls}>
                        {l.label} <span className="btn-arrow" aria-hidden="true">↗</span>
                        <span className="sr-only"> (откроется в новой вкладке)</span>
                      </a>
                    ) : (
                      <span key={l.env} className={`${cls} cursor-default opacity-60`} title="Ссылка появится после публикации демки">
                        {l.label} · скоро
                      </span>
                    );
                  })}
                </div>
                <p className="mt-4 flex gap-2.5 text-sm leading-relaxed text-muted">
                  <span aria-hidden="true" className="shrink-0 text-accent">↳</span>
                  <span>
                    <span className="font-semibold text-ink">Что попробовать: </span>
                    {d.scenario}
                  </span>
                </p>
              </Reveal>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
