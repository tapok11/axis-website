import Link from "next/link";
import { shop, ui } from "@/content";
import ProductArt from "./ProductArt";

export default function Hero() {
  const { hero } = shop;
  const pick = (id: string) => shop.products.find((p) => p.id === id)!;
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden px-5 pt-10 pb-16 md:px-10 md:pt-16 lg:pb-24">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="eyebrow mb-5">{hero.eyebrow}</p>
          <h1 id="hero-title" className="h-display text-[40px] sm:text-6xl xl:text-7xl">{hero.title}</h1>
          <p className="mt-6 max-w-[50ch] text-lg leading-relaxed text-muted">{hero.text}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/#catalog" className="btn-primary min-h-14 px-7 text-base">
              {ui.heroCtas.choose} <span className="btn-arrow" aria-hidden="true">→</span>
            </Link>
            <Link href="/#delivery" className="btn-ghost min-h-14 px-7 text-base">{ui.heroCtas.delivery}</Link>
          </div>
          <ul className="mt-9 flex flex-wrap gap-2">
            {hero.facts.map((f) => (
              <li key={f} className="rounded-full border border-line bg-surface px-4 py-2 text-sm">{f}</li>
            ))}
          </ul>
        </div>
        <div aria-hidden="true" className="relative mx-auto grid w-full max-w-[520px] grid-cols-2 gap-4">
          <div className="col-span-2 rounded-[32px] bg-gradient-to-br from-[#f3d9c0] to-[#e8c3a5] p-6">
            <ProductArt product={pick("pistachio")} className="mx-auto w-full max-w-[340px]" />
          </div>
          <div className="rounded-[28px] bg-accent-soft p-4">
            <ProductArt product={pick("macaron")} className="w-full" />
          </div>
          <div className="rounded-[28px] bg-surface-2 p-4">
            <ProductArt product={pick("eclairs")} className="w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
