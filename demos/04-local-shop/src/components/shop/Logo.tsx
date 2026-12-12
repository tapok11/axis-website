import Link from "next/link";
import { shop } from "@/content";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label={`Кондитерская «${shop.brand.name}», на главную`}>
      <span aria-hidden="true" className="grid size-9 place-items-center rounded-full bg-accent font-[family-name:var(--font-display)] text-lg font-bold text-accent-ink">К</span>
      <span className="font-[family-name:var(--font-display)] text-xl font-bold tracking-[0.02em] uppercase">{shop.brand.name}</span>
    </Link>
  );
}
