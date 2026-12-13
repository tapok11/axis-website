import Link from "next/link";
import { market } from "@/config/markets";
import { studio, t } from "@/content";

/** Согласие на обработку данных со ссылкой на политику (Приоритет 1, п. 11). */
export default function Consent({ checked, onChange, id }: { checked: boolean; onChange: (v: boolean) => void; id: string }) {
  return (
    <label htmlFor={id} className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-muted">
      <input
        id={id}
        type="checkbox"
        required
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--accent)]"
      />
      <span>
        {market.legal.consentText} {t.consentJoin}{" "}
        <Link href="/privacy" className="text-ink underline underline-offset-2">
          {studio.ui.privacyLink}
        </Link>
      </span>
    </label>
  );
}
