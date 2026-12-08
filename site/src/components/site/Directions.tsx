import { site } from "@/content";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

const ICONS: Record<string, React.ReactNode> = {
  beauty: <path d="M7 4l5 8 5-8M12 12v8M8 20h8" />,
  retail: <path d="M4 8h16l-1.5 11h-13L4 8Zm4 0a4 4 0 0 1 8 0" />,
  clinics: <path d="M12 5v14M5 12h14M4 4h16v16H4z" />,
};

export default function Directions() {
  return (
    <section id="directions" aria-labelledby="dir-title" className="section bg-surface">
      <div className="container-x">
        <SectionHead id="dir-title" eyebrow="Направления" title="Три ниши, которые мы знаем изнутри" text="Не делаем «всё для всех». Только бизнес, куда клиенты приходят ногами и где сайт должен приводить записи." />
        <div className="grid gap-4 md:grid-cols-3">
          {site.directions.map((d, i) => (
            <Reveal key={d.id} delay={i * 0.08} className="h-full">
              <article className="flex h-full flex-col rounded-3xl border border-line bg-bg p-7 transition-colors hover:border-accent/40">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {ICONS[d.id]}
                </svg>
                <h3 className="h-display mt-6 text-2xl">{d.title}</h3>
                <p className="mt-2 text-sm text-muted">{d.who}</p>
                <ul className="mt-6 space-y-3 border-t border-line pt-6">
                  {d.items.map((it) => (
                    <li key={it} className="flex gap-3 text-[15px]">
                      <span aria-hidden="true" className="text-accent">→</span>
                      {it}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
