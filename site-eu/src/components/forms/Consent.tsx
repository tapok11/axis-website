import Link from "next/link";
import { market } from "@/config/markets";
import { site } from "@/content";

/** GDPR consent with a link to the privacy policy. */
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
        {market.legal.consentText} as described in the{" "}
        <Link href="/privacy" className="text-ink underline underline-offset-2">
          {site.ui.privacyLink}
        </Link>
        . You can withdraw consent at any time.
      </span>
    </label>
  );
}
