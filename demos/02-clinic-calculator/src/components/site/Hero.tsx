import Image from "next/image";
import Link from "next/link";
import { studio } from "@/content";
import HeroTitle from "./HeroTitle";

export default function Hero() {
  const { hero, brand } = studio;
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden px-5 pt-28 pb-16 md:px-10 md:pt-36 md:pb-24">
      <div aria-hidden="true" className="absolute -top-40 -right-40 h-[520px] w-[520px] rounded-full bg-accent-soft blur-3xl" />
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-xs font-semibold tracking-[0.14em] text-accent uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            {hero.eyebrow}
          </p>
          <div id="hero-title">
            <HeroTitle text={hero.title} />
          </div>
          <p className="mt-6 max-w-[50ch] text-base leading-relaxed text-muted md:text-lg">{hero.subtitle}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/calculator" className="btn-primary min-h-14 px-8 text-base">
              {hero.primaryCta} <span className="btn-arrow" aria-hidden="true">→</span>
            </Link>
            <Link href="/#contact-form" className="btn-ghost min-h-14 px-8 text-base">
              {hero.secondaryCta}
            </Link>
          </div>
          <dl className="mt-12 grid grid-cols-3 gap-4 border-t border-line pt-6">
            {hero.facts.map((f) => (
              <div key={f.label}>
                <dt className="sr-only">{f.label}</dt>
                <dd className="h-display text-2xl text-ink md:text-3xl">{f.value}</dd>
                <dd className="mt-1 text-xs leading-snug text-muted md:text-sm">{f.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] bg-surface-2 md:aspect-[5/6]">
            <Image src={hero.image.src} alt={hero.image.alt} fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
          <figcaption className="absolute bottom-5 left-5 right-5 flex items-center gap-4 rounded-2xl bg-surface/90 p-4 shadow-[0_20px_40px_-20px_rgb(15_42_51/0.4)] backdrop-blur-md md:left-auto md:-left-8 md:right-auto md:max-w-[300px]">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent text-accent-ink" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 3 4 6v6c0 4.4 3.4 8.3 8 9 4.6-.7 8-4.6 8-9V6l-8-3Z" stroke="currentColor" strokeWidth="1.8" /><path d="m8.5 12 2.5 2.5 4.5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
            </span>
            <span className="text-sm leading-snug">
              <span className="block font-semibold">{brand.license}</span>
              <span className="text-muted">Цена фиксируется в договоре</span>
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
