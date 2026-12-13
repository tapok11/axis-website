"use client";

import { openConsentSettings } from "@/lib/consent";

/** Footer link that re-opens the cookie banner. */
export default function CookieSettingsLink() {
  return (
    <button type="button" onClick={openConsentSettings} className="text-left text-muted hover:text-ink">
      Cookie settings
    </button>
  );
}
