import { studio } from "@/content";
import Reveal from "./Reveal";

export default function HowItWorks() {
  return (
    <section aria-labelledby="how-title" className="section bg-surface-2">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow mb-4">Как проходит лечение</p>
          <h2 id="how-title" className="h-section max-w-[18ch]">От расчёта до гарантии — прозрачно</h2>
        </Reveal>
        <ol className="mt-12 grid gap-8 md:grid-cols-2 md:gap-6 lg:grid-cols-4">
          {studio.steps.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={i * 0.1} className="flex flex-col gap-3 border-t border-ink/20 pt-6">
                <span className="h-display text-5xl text-accent" aria-hidden="true">0{i + 1}</span>
                <h3 className="text-xl font-semibold tracking-[-0.01em]">{step.title}</h3>
                <p className="max-w-[34ch] leading-relaxed text-muted">{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
