"use client";

import SplitText from "@/components/react-bits/SplitText/SplitText";

/** Заголовок первого экрана: слова появляются по очереди. Для скринридеров — обычный текст. */
export default function HeroTitle({ text }: { text: string }) {
  return (
    <h1 className="h-display text-[14vw] text-white sm:text-7xl lg:text-[96px] [&_*]:!leading-[0.98]">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        <SplitText text={text} tag="span" splitType="words" effect="rise" trigger="load" delay={0.08} duration={1} textAlign="left" />
      </span>
    </h1>
  );
}
