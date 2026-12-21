import Link from "next/link";
import Stage from "@/components/wa/Stage";
import { content, text } from "@/content";
import { axisUrl, leadHref } from "@/lib/lead";

const U = text;

function Lead({ className = "btn-primary", short = false }: { className?: string; short?: boolean }) {
  const href = leadHref();
  if (!href) return null;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {short ? U.leadShort : U.lead} <span aria-hidden="true">↗</span>
      <span className="sr-only"> (откроется в новой вкладке)</span>
    </a>
  );
}

function Head({ eyebrow, title, text, id }: { eyebrow: string; title: string; text?: string; id: string }) {
  return (
    <div className="mb-10 max-w-2xl md:mb-14">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="h-display mt-4 text-3xl md:text-5xl">{title}</h2>
      {text && <p className="mt-4 leading-relaxed text-muted md:text-lg">{text}</p>}
    </div>
  );
}

export default function Home() {
  const axis = axisUrl();
  const lead = leadHref();
  return (
    <>
      <div className="border-b border-line bg-surface px-5 py-2 text-center text-xs text-muted">
        {axis ? <a href={axis} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-ink hover:underline">{U.plaque}</a> : U.plaque}
      </div>
      <header className="container-x flex items-center justify-between gap-4 py-5">
        <p className="flex items-center gap-2.5 font-semibold">
          <span aria-hidden="true" className="grid size-9 place-items-center rounded-xl bg-[var(--wa-green)] text-[#06281c]">
            <svg viewBox="0 0 24 24" className="size-5 fill-current"><path d="M12 2a10 10 0 0 0-8.7 14.9L2 22l5.3-1.3A10 10 0 1 0 12 2Zm0 2a8 8 0 1 1-4.2 14.8l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 0 1 12 4Z" /></svg>
          </span>
          {content.business.name} · бот записи
        </p>
        <Lead className="btn-ghost btn-sm" short />
      </header>

      <main id="main">
        {/* Первый экран */}
        <section className="container-x pt-8 pb-16 md:pt-16 md:pb-24">
          <p className="eyebrow">{U.hero.eyebrow}</p>
          <h1 className="h-display mt-5 max-w-4xl text-[40px] md:text-7xl">{U.hero.title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{U.hero.text}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#chat" className="btn-primary">{U.hero.try} <span aria-hidden="true">↓</span></a>
            <Lead className="btn-ghost" />
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm">
            {U.hero.facts.map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span aria-hidden="true" className="grid size-5 place-items-center rounded-full bg-accent text-[11px] font-bold text-accent-ink">✓</span>
                {f}
              </li>
            ))}
          </ul>
        </section>

        {/* Живое демо */}
        <section id="chat" aria-labelledby="stage-title" className="section scroll-mt-4 border-t border-line">
          <div className="container-x">
            <Head id="stage-title" eyebrow={U.stage.eyebrow} title={U.stage.title} text={U.stage.text} />
            <Stage />
          </div>
        </section>

        {/* Как устроено */}
        <section aria-labelledby="how-title" className="section border-t border-line">
          <div className="container-x">
            <Head id="how-title" eyebrow={U.how.eyebrow} title={U.how.title} />
            <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {U.how.steps.map((s, i) => (
                <li key={s.title} className="card p-6">
                  <span className="num text-3xl text-accent">0{i + 1}</span>
                  <h3 className="mt-5 text-lg font-semibold leading-snug">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Что получает салон */}
        <section aria-labelledby="gets-title" className="section border-t border-line">
          <div className="container-x">
            <Head id="gets-title" eyebrow={U.gets.eyebrow} title={U.gets.title} />
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {U.gets.items.map((s) => (
                <li key={s.title} className="rounded-3xl border border-line p-6">
                  <h3 className="text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Цена */}
        <section aria-labelledby="price-title" className="section border-t border-line">
          <div className="container-x grid gap-6 lg:grid-cols-[1.2fr_1fr]">
            <div className="card p-7 md:p-10">
              <p className="eyebrow">{U.price.eyebrow}</p>
              <h2 id="price-title" className="h-display mt-4 text-3xl md:text-4xl">{U.price.title}</h2>
              <p className="num mt-6 text-5xl text-accent md:text-6xl">{U.price.price}</p>
              <p className="mt-2 text-sm text-muted">{U.price.priceNote}</p>
              <ul className="mt-8 space-y-3">
                {U.price.includes.map((x) => (
                  <li key={x} className="flex gap-3 text-[15px]">
                    <span aria-hidden="true" className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent text-[11px] font-bold text-accent-ink">✓</span>
                    {x}
                  </li>
                ))}
              </ul>
              <div className="mt-9"><Lead /></div>
            </div>
            <div className="flex flex-col gap-6">
              <div className="rounded-3xl border border-line p-7">
                <h3 className="font-semibold">{U.price.extraTitle}</h3>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
                  {U.price.extra.map((x) => <li key={x}>• {x}</li>)}
                </ul>
              </div>
              <p className="rounded-3xl bg-accent-soft p-7 text-sm leading-relaxed">{U.price.market}</p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section aria-labelledby="faq-title" className="section border-t border-line">
          <div className="container-x max-w-3xl">
            <Head id="faq-title" eyebrow={U.faq.eyebrow} title={U.faq.title} />
            <div className="divide-y divide-line border-y border-line">
              {U.faq.items.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-semibold">
                    {f.q}
                    <span aria-hidden="true" className="text-2xl text-accent transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Финальный призыв */}
        {lead && (
          <section aria-labelledby="cta-title" className="section border-t border-line">
            <div className="container-x text-center">
              <h2 id="cta-title" className="h-display mx-auto max-w-3xl text-3xl md:text-5xl">{U.cta.title}</h2>
              <p className="mx-auto mt-5 max-w-xl text-muted">{U.cta.text}</p>
              <div className="mt-8 flex justify-center"><Lead /></div>
            </div>
          </section>
        )}
      </main>

      <footer className="container-x flex flex-col gap-3 border-t border-line py-8 pb-28 text-sm text-muted md:flex-row md:items-center md:justify-between md:pb-8">
        <p className="max-w-xl">{U.footer.note}</p>
        <nav className="flex gap-5">
          <Link href="/privacy" className="underline-offset-4 hover:text-ink hover:underline">{U.footer.privacy}</Link>
          {axis && <a href={axis} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-ink hover:underline">{U.footer.made}</a>}
        </nav>
      </footer>

      {/* Закреплённая кнопка на телефоне */}
      {lead && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-bg/90 p-3 backdrop-blur md:hidden">
          <Lead className="btn-primary w-full" />
        </div>
      )}
    </>
  );
}
