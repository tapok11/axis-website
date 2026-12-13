"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { site } from "@/content";
import { AutopilotScreen, ClinicScreen, PhoneChat, SalonScreen } from "./Mockups";

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const { hero, ui } = site;
  const [before, after] = hero.title.split(hero.accentWord);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from(".h-word", { yPercent: 105, duration: 0.9, stagger: 0.05 })
          .from(".h-fade", { y: 20, opacity: 0, duration: 0.7, stagger: 0.08 }, "-=0.5")
          .from(".h-card", { y: 80, opacity: 0, rotate: 0, duration: 1.1, stagger: 0.12 }, 0.2);
        // Cards drift apart slightly on scroll
        gsap.to(".h-card-1", { yPercent: -10, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
        gsap.to(".h-card-3", { yPercent: 12, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
      });
    },
    { scope: root },
  );

  const words = (text: string, accent = false) =>
    text
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((w, i) => (
        <span key={`${w}-${i}`} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <span className={`h-word inline-block ${accent ? "text-accent" : ""}`}>{w}&nbsp;</span>
        </span>
      ));

  return (
    <section ref={root} aria-labelledby="hero-title" className="relative overflow-hidden px-5 pt-28 pb-16 md:px-10 md:pt-32 lg:pb-24">
      {/* Background: grid and soft accent glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 [background-image:linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_30%_20%,black,transparent_70%)] opacity-50" />
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/3 size-[640px] rounded-full bg-accent/10 blur-[120px]" />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
        <div>
          <p className="h-fade mb-6 inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-1.5 text-sm font-semibold tracking-[0.12em] uppercase text-muted">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
            {hero.eyebrow}
          </p>
          <h1 id="hero-title" className="h-display text-[34px] sm:text-[50px] xl:text-[60px]">
            <span className="sr-only">{hero.title}</span>
            <span aria-hidden="true">
              {words(before)}
              {words(hero.accentWord, true)}
              {words(after)}
            </span>
          </h1>
          <p className="h-fade mt-6 max-w-[54ch] text-lg leading-relaxed text-[#cbd5e1]">{hero.text}</p>
          <div className="h-fade mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/#demos" className="btn-primary min-h-14 px-7 text-base">
              {ui.demosCta} <span className="btn-arrow" aria-hidden="true">→</span>
            </Link>
            <Link href="/#contact" className="btn-ghost min-h-14 px-7 text-base">
              {ui.cta}
            </Link>
          </div>
          <ul className="h-fade mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#cbd5e1]">
            {hero.facts.map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span aria-hidden="true" className="text-accent">✦</span>
                {f}
              </li>
            ))}
          </ul>
        </div>

        {/* Fan of three demo previews */}
        <div aria-hidden="true" className="relative mx-auto aspect-[1/0.92] w-full max-w-[560px]">
          <div className="h-card h-card-1 absolute top-0 left-0 w-[78%] -rotate-[5deg] [container-type:inline-size] overflow-hidden rounded-2xl border border-white/10 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)]">
            <SalonScreen />
          </div>
          <div className="h-card absolute top-[24%] right-0 w-[72%] rotate-[4deg] [container-type:inline-size] overflow-hidden rounded-2xl border border-white/10 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)]">
            <ClinicScreen />
          </div>
          <div className="h-card h-card-3 absolute bottom-0 left-[6%] w-[70%] -rotate-[2deg] [container-type:inline-size] overflow-hidden rounded-2xl border border-white/10 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)]">
            <AutopilotScreen />
          </div>
          <div className="h-card absolute right-[2%] bottom-[4%] hidden w-[30%] rotate-[3deg] sm:block">
            <PhoneChat />
          </div>
        </div>
      </div>
    </section>
  );
}
