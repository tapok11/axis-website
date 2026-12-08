"use client";

import Noise from "@/components/react-bits/Noise/Noise";

/** Лёгкое плёночное зерно поверх фото первого экрана. */
export default function HeroDecor() {
  return <Noise opacity={0.07} fps={12} blendMode="overlay" className="pointer-events-none absolute inset-0 -z-10" />;
}
