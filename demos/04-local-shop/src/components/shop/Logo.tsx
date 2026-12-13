import Link from "next/link";
import { shop, ui, fill } from "@/content";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label={fill(ui.logoLabel, { name: shop.brand.name })}>
      <span aria-hidden="true" className="grid size-9 place-items-center rounded-full bg-accent font-[family-name:var(--font-display)] text-lg font-bold text-accent-ink">{ui.logoLetter}</span>
      <span className="font-[family-name:var(--font-display)] text-xl font-bold tracking-[0.02em] uppercase">{shop.brand.name}</span>
    </Link>
  );
}
