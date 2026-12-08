import { site } from "@/content";
import Reveal from "./Reveal";

/** FAQ — ровно 5 вопросов. Нативный <details>: работает без JS. */
export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section">
      <div className="container-x grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-16">
        <Reveal>
          <p className="eyebrow mb-4">Частые вопросы</p>
          <h2 id="faq-title" className="h-section">Отвечаем заранее</h2>
        </Reveal>
        <div className="divide-y divide-line border-y border-line">
          {site.faq.map((item) => (
            <details key={item.q} className="group py-2">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-semibold tracking-[-0.01em] [&::-webkit-details-marker]:hidden">
                {item.q}
                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line transition-transform duration-300 group-open:rotate-45 group-open:border-accent group-open:text-accent" aria-hidden="true">+</span>
              </summary>
              <p className="max-w-[60ch] pb-5 leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
