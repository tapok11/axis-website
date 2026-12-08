import { site } from "@/content";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function Standard() {
  const { standard } = site;
  return (
    <section id="standard" aria-labelledby="std-title" className="section">
      <div className="container-x">
        <SectionHead
          id="std-title"
          eyebrow="Стандарт Axis"
          title={standard.title}
          text="12 пунктов, без которых сайт теряет заявки. Проверяем каждый перед запуском — по списку, а не на глаз."
        />
        <Reveal>
          <ol className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {standard.items.map((it, i) => (
              <li key={it} className="flex min-h-[120px] flex-col justify-between gap-4 bg-bg p-5">
                <span className="font-[family-name:var(--font-display)] text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[15px] leading-snug">{it}</span>
              </li>
            ))}
          </ol>
        </Reveal>
        <Reveal className="mt-6">
          <div className="rounded-3xl bg-accent p-7 text-accent-ink md:p-10">
            <h3 className="h-display text-2xl md:text-3xl">Безопасность — тоже без доплат</h3>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {standard.security.map((s) => (
                <li key={s} className="flex gap-2.5 text-[15px] font-medium">
                  <span aria-hidden="true">✓</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
