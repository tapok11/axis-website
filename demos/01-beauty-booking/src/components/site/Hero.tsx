import Image from "next/image";
import Link from "next/link";
import { studio } from "@/content";
import HeroTitle from "./HeroTitle";
import HeroDecor from "./HeroDecor";

export default function Hero() {
  const { hero, contacts } = studio;
  return (
    <section aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-dark text-white">
      <Image
        src={hero.image.src}
        alt={hero.image.alt}
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(0_0_0/0.45)_0%,rgb(0_0_0/0.15)_35%,rgb(0_0_0/0.75)_100%)]" />
      <HeroDecor />

      <div className="container-x px-5 pt-32 pb-28 md:px-10 md:pb-20">
        <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold tracking-[0.16em] uppercase backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-[#7ee0a1]" aria-hidden="true" />
          {hero.eyebrow}
        </p>
        <div id="hero-title" className="max-w-[15ch]">
          <HeroTitle text={hero.title} />
        </div>
        <p className="mt-6 max-w-[52ch] text-base leading-relaxed text-white/85 md:text-lg">{hero.subtitle}</p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link href="/booking" className="btn-primary min-h-14 px-8 text-base">
            {hero.primaryCta} <span className="btn-arrow" aria-hidden="true">→</span>
          </Link>
          <Link href="/#services" className="btn-light min-h-14 px-8 text-base">
            {hero.secondaryCta}
          </Link>
        </div>

        <ul className="mt-12 hidden gap-8 border-t border-white/20 pt-6 text-sm text-white/80 md:flex">
          {hero.facts.map((f) => (
            <li key={f} className="flex items-center gap-2">
              <span aria-hidden="true">✦</span> {f}
            </li>
          ))}
          <li className="ml-auto">{contacts.address}</li>
        </ul>
      </div>
    </section>
  );
}
