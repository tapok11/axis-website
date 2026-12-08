"use client";

import SplitText from "@/components/react-bits/SplitText/SplitText";

export default function HeroTitle({ text }: { text: string }) {
  return (
    <h1 className="h-display max-w-[14ch] text-[12vw] sm:text-6xl lg:text-[76px] [&_*]:!leading-[1.02]">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        <SplitText text={text} tag="span" splitType="words" effect="rise" trigger="load" delay={0.06} duration={0.9} textAlign="left" />
      </span>
    </h1>
  );
}
