import Link from "next/link";

/** Логотип Axis: ось-перекрестье + слово. */
export default function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} className="flex items-center gap-2.5" aria-label="Axis Website — на главную">
      <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="9" fill="var(--accent)" />
        <path d="M16 7v18M7 16h18" stroke="var(--accent-ink)" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="16" cy="16" r="4.2" fill="var(--accent)" stroke="var(--accent-ink)" strokeWidth="2.6" />
      </svg>
      <span aria-hidden="true" className="font-[family-name:var(--font-display)] text-[17px] font-semibold tracking-[-0.03em]">
        Axis<span className="text-muted"> Website</span>
      </span>
    </Link>
  );
}
