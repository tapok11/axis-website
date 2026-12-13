"use client";

import { market } from "@/config/markets";

/** Optional phone in any international format — no country-specific mask. */
export default function PhoneInput({
  id,
  value,
  onChange,
  invalid,
  describedBy,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  invalid?: boolean;
  describedBy?: string;
}) {
  return (
    <input
      id={id}
      name="phone"
      type="tel"
      inputMode="tel"
      autoComplete="tel"
      maxLength={32}
      placeholder={market.phone.placeholder}
      value={value}
      aria-invalid={invalid || undefined}
      aria-describedby={describedBy}
      onChange={(e) => onChange(e.target.value.replace(/[^\d\s()+\-./]/g, ""))}
      className="field"
    />
  );
}
