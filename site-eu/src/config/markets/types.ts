/**
 * Everything that depends on the country / market lives here.
 * Copy of the KZ site adapted for the EU/UK market: one market (eu).
 */
export type MapProvider = "2gis" | "google";

export interface MarketConfig {
  /** Market code, used in NEXT_PUBLIC_MARKET */
  id: string;
  /** BCP-47 locale for dates and numbers */
  locale: string;
  /** <html lang> */
  htmlLang: string;
  /** og:locale */
  ogLocale: string;
  /** IANA time zone */
  timeZone: string;
  currency: {
    code: string;
    /** Word shown before a price, e.g. "from" */
    fromLabel: string;
  };
  phone: {
    /** Example shown as placeholder; any international format is accepted */
    placeholder: string;
    /** Allowed number of digits (E.164: 7–15) */
    minDigits: number;
    maxDigits: number;
  };
  map: {
    provider: MapProvider;
    openLabel: string;
    routeLabel: string;
  };
  legal: {
    /** Data-protection law the privacy policy is based on */
    privacyLawName: string;
    /** Consent text next to the form */
    consentText: string;
  };
  /** First day of the week: 1 — Monday, 0 — Sunday */
  weekStartsOn: 0 | 1;
}
