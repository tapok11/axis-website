import type { ReactNode } from "react";
import Reveal from "./Reveal";

export default function SectionHead({ id, eyebrow, title, text }: { id: string; eyebrow: string; title: ReactNode; text?: string }) {
  return (
    <Reveal className="mb-12 max-w-3xl md:mb-16">
      <p className="eyebrow mb-4">{eyebrow}</p>
      <h2 id={id} className="h-section">{title}</h2>
      {text && <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-muted">{text}</p>}
    </Reveal>
  );
}
