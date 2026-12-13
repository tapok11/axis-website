import Image from "next/image";
import { studio, t } from "@/content";
import Reveal from "./Reveal";

/** Bento-сетка «Почему мы»: 1 большая карточка с фото + 4 факта. */
export default function WhyUs() {
  const photo = studio.works[studio.works.length - 2];
  return (
    <section aria-labelledby="why-title" className="section">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow mb-4">{t.sections.why.eyebrow}</p>
          <h2 id="why-title" className="h-section max-w-[16ch]">{t.sections.why.title}</h2>
        </Reveal>
        <div className="mt-12 grid gap-3 md:grid-cols-4 md:grid-rows-2">
          <Reveal className="md:col-span-2 md:row-span-2">
            <figure className="relative h-full min-h-[320px] overflow-hidden rounded-3xl">
              <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              {photo.caption && (
                <figcaption className="absolute bottom-4 left-4 rounded-full bg-black/45 px-4 py-2 text-sm text-white backdrop-blur-md">
                  {photo.caption}
                </figcaption>
              )}
            </figure>
          </Reveal>
          {studio.why.map((w, i) => (
            <Reveal key={w.title} delay={i * 0.08}>
              <div className={`flex h-full flex-col justify-between gap-8 rounded-3xl p-6 ${i === 0 ? "bg-accent text-accent-ink" : "card"}`}>
                <span className="h-display text-4xl opacity-60" aria-hidden="true">✦</span>
                <div>
                  <h3 className="text-lg font-semibold tracking-[-0.01em]">{w.title}</h3>
                  <p className={`mt-2 text-sm leading-relaxed ${i === 0 ? "opacity-85" : "text-muted"}`}>{w.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
