import { site } from "@/content";
import { founderName } from "@/lib/contacts";

/**
 * Живой человек за студией: имя основателя и одна фраза.
 * Без фото со стока — только буква-монограмма. Пока NEXT_PUBLIC_FOUNDER_NAME не задан, блок скрыт.
 */
export default function Founder({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  if (!founderName) return null;
  return (
    <div className={`flex items-start gap-3.5 ${className}`}>
      <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-accent-soft font-[family-name:var(--font-display)] text-lg text-accent">
        {founderName.charAt(0).toUpperCase()}
      </span>
      <p className="text-sm leading-relaxed text-muted">
        <span className="font-semibold text-ink">{founderName}</span>, {site.founder.role}.
        {!compact && <span className="block max-w-[46ch]">{site.founder.line}</span>}
      </p>
    </div>
  );
}
