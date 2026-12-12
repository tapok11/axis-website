import type { MarketConfig } from "./types";

/**
 * Заготовка под американский рынок. Тексты и юридические формулировки
 * нужно проверить с юристом перед запуском (CCPA / законы штата).
 */
export const us: MarketConfig = {
  id: "us",
  locale: "en-US",
  htmlLang: "en",
  ogLocale: "en_US",
  timeZone: "America/New_York",
  currency: { code: "USD", fromLabel: "from" },
  phone: {
    countryCode: "+1",
    mask: "+1 (###) ###-####",
    placeholder: "+1 (555) 000-0000",
    nationalDigits: 10,
  },
  map: {
    provider: "google",
    openLabel: "Open in Google Maps",
    routeLabel: "Get directions",
  },
  legal: {
    privacyLawName: "California Consumer Privacy Act (CCPA)",
    consentText: "I agree to the processing of my personal data",
  },
  weekStartsOn: 0,
};
