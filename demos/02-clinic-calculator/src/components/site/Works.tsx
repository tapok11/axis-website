"use client";

import Masonry from "@/components/react-bits/Masonry/Masonry";
import { studio } from "@/content";
import imageLoader from "@/lib/image-loader";
import SectionHead from "./SectionHead";

export default function Works() {
  const items = studio.gallery.map((w, i) => ({
    id: i,
    img: imageLoader({ src: w.src, width: 720 }),
    width: w.width,
    height: w.height,
    alt: w.alt,
    title: w.caption,
  }));

  return (
    <section id="clinic" aria-labelledby="works-title" className="section bg-surface">
      <div className="container-x">
        <SectionHead
          eyebrow="Клиника изнутри"
          title="Чисто, светло и спокойно"
          aside={<p className="max-w-[32ch] text-muted">Нажмите на фото, чтобы рассмотреть ближе.</p>}
        />
        <Masonry
          items={items}
          columns="auto"
          columnWidth={260}
          gap={14}
          radius={20}
          hoverEffect="zoom"
          captions="always"
          lightbox
          revealOnScroll
          animateFrom="bottom"
          blurToFocus
        />
        <ul className="sr-only">
          {studio.gallery.map((w) => (
            <li key={w.src}>{w.caption ? `${w.caption}: ${w.alt}` : w.alt}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
