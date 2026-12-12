import { site } from "@/content";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function Process() {
  return (
    <section id="process" aria-labelledby="proc-title" className="section bg-surface">
      <div className="container-x">
        <SectionHead id="proc-title" eyebrow="Как работаем" title="Четыре шага, и на каждом вы видите результат" />
        <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {site.process.map((p, i) => (
            <li key={p.title} className="h-full">
              <Reveal delay={i * 0.08} className="flex h-full flex-col rounded-3xl border border-line bg-bg p-6">
                <div className="flex items-start justify-between gap-3">
                  <span className="font-[family-name:var(--font-display)] text-5xl font-semibold tracking-[-0.05em] text-accent">{i + 1}</span>
                  <span className="rounded-full border border-line px-3 py-1 text-sm text-muted">{p.time}</span>
                </div>
                <h3 className="mt-6 text-xl font-semibold">{p.title}</h3>
                <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">{p.text}</p>
                <p className="mt-6 rounded-2xl bg-surface-2 px-4 py-3 text-sm">
                  <span className="text-muted">Итог: </span>
                  {p.result}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
        <Reveal className="mt-4 flex flex-col gap-5 rounded-3xl border border-line bg-bg p-6 md:flex-row md:items-center md:gap-10 md:p-8">
          <dl className="flex flex-wrap gap-x-10 gap-y-4">
            <div>
              <dt className="text-sm text-muted">Стоимость</dt>
              <dd className="h-display mt-1 text-[28px] text-accent md:text-4xl">{site.processSummary.price}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Запуск</dt>
              <dd className="h-display mt-1 text-[28px] md:text-4xl">{site.processSummary.time}</dd>
            </div>
          </dl>
          <p className="max-w-[46ch] text-[15px] leading-relaxed text-muted md:ml-auto">{site.processSummary.note}</p>
        </Reveal>
      </div>
    </section>
  );
}
