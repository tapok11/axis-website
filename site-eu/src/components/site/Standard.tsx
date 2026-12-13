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
          eyebrow="The Axis standard"
          title={standard.title}
          text="12 points without which a website loses inquiries — or fails EU rules. We check every one before launch, against a checklist."
        />
        <Reveal>
          <ol className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {standard.items.map((it, i) => (
              <li key={it.text} className={`flex min-h-[120px] flex-col justify-between gap-4 p-5 ${it.featured ? "bg-accent-soft" : "bg-bg"}`}>
                <span className="flex items-center justify-between gap-3">
                  <span className="font-[family-name:var(--font-display)] text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                  {it.featured && <span className="rounded-full border border-accent/50 px-2.5 py-0.5 text-xs font-semibold text-accent">EU core</span>}
                </span>
                <span className={`text-[15px] leading-snug ${it.featured ? "font-semibold" : ""}`}>{it.text}</span>
              </li>
            ))}
          </ol>
        </Reveal>
        <Reveal className="mt-6">
          <div className="rounded-3xl bg-accent p-7 text-accent-ink md:p-10">
            <h3 className="h-display text-2xl md:text-3xl">Security is included too</h3>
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
