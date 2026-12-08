import type { ReactNode } from "react";
import Reveal from "./Reveal";

export default function SectionHead({ eyebrow, title, aside }: { eyebrow: string; title: string; aside?: ReactNode }) {
  return (
    <Reveal className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="eyebrow mb-4">{eyebrow}</p>
        <h2 className="h-section max-w-[16ch]">{title}</h2>
      </div>
      {aside}
    </Reveal>
  );
}
