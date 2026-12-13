import type { MarketConfig } from "./types";

/**
 * Европа (англоязычная версия для портфолио site-eu).
 * Демо-заведения условно находятся в Дублине: евро, английский, Google Maps, GDPR.
 */
export const eu: MarketConfig = {
  id: "eu",
  locale: "en-IE",
  htmlLang: "en",
  ogLocale: "en_IE",
  timeZone: "Europe/Dublin",
  currency: { code: "EUR", fromLabel: "from" },
  phone: {
    countryCode: "+353",
    mask: "+353 ## ### ####",
    placeholder: "+353 85 123 4567",
    nationalDigits: 9,
  },
  map: {
    provider: "google",
    openLabel: "Open in Google Maps",
    routeLabel: "Get directions",
  },
  legal: {
    privacyLawName: "the EU General Data Protection Regulation (GDPR)",
    consentText: "I agree to the processing of my personal data",
  },
  weekStartsOn: 1,
};
