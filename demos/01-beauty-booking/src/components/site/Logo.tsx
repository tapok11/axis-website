import Link from "next/link";
import { studio, t } from "@/content";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`group inline-flex items-baseline gap-2 ${className}`}>
      <span className="sr-only">{studio.brand.name}, {t.logoHome}</span>
      <span aria-hidden="true" className="h-display text-[28px] leading-none tracking-[-0.02em]">{studio.brand.shortName}</span>
      <span aria-hidden="true" className="hidden text-[10px] font-semibold tracking-[0.22em] uppercase opacity-60 sm:inline">
        {studio.vertical === "barber" ? "barbershop" : "beauty studio"}
      </span>
    </Link>
  );
}
