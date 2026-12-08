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
                <span className="font-[family-name:var(--font-display)] text-5xl font-semibold tracking-[-0.05em] text-accent">{i + 1}</span>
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
      </div>
    </section>
  );
}
