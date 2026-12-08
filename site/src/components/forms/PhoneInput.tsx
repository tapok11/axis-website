"use client";

import { market } from "@/config/markets";
import { formatPhone } from "@/lib/format";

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
      required
      placeholder={market.phone.placeholder}
      value={value}
      aria-invalid={invalid || undefined}
      aria-describedby={describedBy}
      onChange={(e) => onChange(formatPhone(e.target.value))}
      onFocus={() => !value && onChange(market.phone.countryCode + " ")}
      className="field"
    />
  );
}
