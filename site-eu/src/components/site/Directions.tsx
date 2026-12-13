import Link from "next/link";
import { site } from "@/content";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

const ICONS: Record<string, React.ReactNode> = {
  beauty: <path d="M7 4l5 8 5-8M12 12v8M8 20h8" />,
  retail: <path d="M4 8h16l-1.5 11h-13L4 8Zm4 0a4 4 0 0 1 8 0" />,
  clinics: <path d="M12 5v14M5 12h14M4 4h16v16H4z" />,
  hotels: <path d="M3 20V9l9-5 9 5v11M3 20h18M9 20v-6h6v6M8 10h.01M16 10h.01" />,
  architecture: <path d="M4 20h16M6 20V8l6-4 6 4v12M10 20v-5h4v5M4 8h16" />,
  b2b: <path d="M4 8h16v11H4zM9 8V5h6v3M4 13h16" />,
};

export default function Directions() {
  return (
    <section id="directions" aria-labelledby="dir-title" className="section bg-surface">
      <div className="container-x">
        <SectionHead
          id="dir-title"
          eyebrow="Niches"
          title="Six niches we know from the inside"
          text="We don’t build “everything for everyone”. We focus on businesses where a website has one job: bring bookings, quotes and qualified inquiries."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {site.directions.map((d, i) => (
            <Reveal key={d.id} delay={(i % 3) * 0.08} className="h-full">
              <article aria-labelledby={`dir-${d.id}`} className="flex h-full flex-col rounded-3xl border border-line bg-bg p-7 transition-colors hover:border-accent/40">
                <div className="flex items-start justify-between gap-4">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {ICONS[d.id]}
                  </svg>
                  {d.isNew && <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold tracking-[0.08em] text-accent uppercase">New</span>}
                </div>
                <h3 id={`dir-${d.id}`} className="h-display mt-6 text-[22px] leading-[1.1] md:text-2xl">{d.title}</h3>
                {d.tag && <p className="mt-3 text-sm font-semibold text-accent">{d.tag}</p>}
                <p className="mt-2 text-sm text-muted">{d.who}</p>
                <ul className="mt-6 flex-1 space-y-3 border-t border-line pt-6">
                  {d.items.map((it) => (
                    <li key={it} className="flex gap-3 text-[15px]">
                      <span aria-hidden="true" className="text-accent">→</span>
                      {it}
                    </li>
                  ))}
                </ul>
                {d.demo ? (
                  <Link href={d.demo.href} className="mt-6 inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold underline-offset-4 hover:underline">
                    {d.demo.label} <span aria-hidden="true" className="text-accent">↓</span>
                    <span className="sr-only"> for {d.title}</span>
                  </Link>
                ) : (
                  <Link href="/#contact" className="mt-6 inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold underline-offset-4 hover:underline">
                    Ask for a walkthrough <span aria-hidden="true" className="text-accent">→</span>
                    <span className="sr-only"> for {d.title}</span>
                  </Link>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
