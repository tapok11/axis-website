import Link from "next/link";
import { studio } from "@/content";
import Reveal from "./Reveal";

export default function FinalCta() {
  const { finalCta } = studio;
  return (
    <section aria-labelledby="final-cta-title" className="section">
      <Reveal className="container-x">
        <div className="relative overflow-hidden rounded-[32px] bg-dark px-6 py-14 text-dark-ink md:px-16 md:py-20">
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-accent/40 blur-3xl" aria-hidden="true" />
          <h2 id="final-cta-title" className="h-display relative max-w-[14ch] text-5xl md:text-7xl">{finalCta.title}</h2>
          <p className="relative mt-5 max-w-[44ch] opacity-80">{finalCta.text}</p>
          <Link href="/booking" className="btn-primary relative mt-8 min-h-14 px-8 text-base">
            {finalCta.button} <span className="btn-arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
