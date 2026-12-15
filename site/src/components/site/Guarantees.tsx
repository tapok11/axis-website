import { site } from "@/content";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

/** Гарантии простым языком: 4–6 карточек вместо технического чек-листа. */
export default function Guarantees() {
  const { guarantees } = site;
  return (
    <section id="guarantees" aria-labelledby="guar-title" className="section">
      <div className="container-x">
        <SectionHead id="guar-title" eyebrow="Гарантии" title={guarantees.title} text={guarantees.text} />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {guarantees.items.map((g, i) => (
            <li key={g.title} className="h-full">
              <Reveal delay={i * 0.06} className="flex h-full flex-col rounded-3xl border border-line bg-surface p-6 md:p-7">
                <span aria-hidden="true" className="grid size-10 place-items-center rounded-full bg-accent-soft text-accent">✓</span>
                <h3 className="mt-5 text-xl font-semibold tracking-[-0.01em]">{g.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{g.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
