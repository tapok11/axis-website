"use client";

import Link from "next/link";
import TiltedCard from "@/components/react-bits/TiltedCard/TiltedCard";
import { studio } from "@/content";
import imageLoader from "@/lib/image-loader";
import SectionHead from "./SectionHead";

export default function Masters() {
  return (
    <section id="masters" aria-labelledby="masters-title" className="section">
      <div className="container-x">
        <SectionHead
          eyebrow="Мастера"
          title="Выберите своего мастера"
          aside={<p className="max-w-[36ch] text-muted">На фото — примеры работ по направлению мастера. Запишитесь к конкретному мастеру или к любому свободному.</p>}
        />
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {studio.masters.map((m) => (
            <li key={m.id} className="flex flex-col">
              <TiltedCard
                imageSrc={imageLoader({ src: m.cover.src, width: 640 })}
                altText={m.cover.alt}
                containerHeight="380px"
                imageHeight="380px"
                imageWidth="100%"
                rotateAmplitude={8}
                scaleOnHover={1.03}
                showTooltip={false}
                flipOnClick={false}
                gyroscope={false}
                glare={0.25}
                radius={24}
              />
              <div className="mt-5 flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-xl font-semibold tracking-[-0.01em]">{m.name}</h3>
                  <p className="text-sm font-medium text-accent">{m.role}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{m.about}</p>
                </div>
              </div>
              <Link href={`/booking?master=${m.id}`} className="btn-ghost mt-4 min-h-11 self-start text-sm">
                Записаться к мастеру
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
