import type { MarketConfig } from "./types";

/** European market (EU / UK): English, EUR, Google Maps, GDPR. */
export const eu: MarketConfig = {
  id: "eu",
  locale: "en-IE",
  htmlLang: "en",
  ogLocale: "en_GB",
  timeZone: "Europe/Berlin",
  currency: { code: "EUR", fromLabel: "from" },
  phone: {
    placeholder: "+49 151 2345 6789",
    minDigits: 7,
    maxDigits: 15,
  },
  map: {
    provider: "google",
    openLabel: "Open in Google Maps",
    routeLabel: "Get directions",
  },
  legal: {
    privacyLawName: "the EU General Data Protection Regulation (Regulation (EU) 2016/679, “GDPR”)",
    consentText: "I agree to the processing of my personal data",
  },
  weekStartsOn: 1,
};
