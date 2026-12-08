import Image from "next/image";
import { studio } from "@/content";
import Reveal from "./Reveal";

/** Bento «Почему нам доверяют». Без выдуманных отзывов и цифр. */
export default function Trust() {
  const photo = studio.gallery[1];
  return (
    <section aria-labelledby="trust-title" className="section bg-surface-2">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow mb-4">Почему нам доверяют</p>
          <h2 id="trust-title" className="h-section max-w-[18ch]">Честная цена и понятный план лечения</h2>
        </Reveal>
        <div className="mt-12 grid gap-3 md:grid-cols-3">
          <Reveal className="md:row-span-2">
            <figure className="relative h-full min-h-[300px] overflow-hidden rounded-3xl">
              <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
              {photo.caption && (
                <figcaption className="absolute bottom-4 left-4 rounded-full bg-black/50 px-4 py-2 text-sm text-white backdrop-blur-md">{photo.caption}</figcaption>
              )}
            </figure>
          </Reveal>
          {studio.trust.map((t, i) => (
            <Reveal key={t.title} delay={i * 0.06}>
              <div className={`flex h-full flex-col gap-3 rounded-3xl p-6 md:p-7 ${i === 1 ? "bg-accent text-accent-ink" : "card"}`}>
                <h3 className="text-lg font-semibold tracking-[-0.02em]">{t.title}</h3>
                <p className={`text-sm leading-relaxed ${i === 1 ? "opacity-90" : "text-muted"}`}>{t.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
