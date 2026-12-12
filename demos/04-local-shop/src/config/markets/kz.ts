import type { MarketConfig } from "./types";

export const kz: MarketConfig = {
  id: "kz",
  locale: "ru-KZ",
  htmlLang: "ru",
  ogLocale: "ru_KZ",
  timeZone: "Asia/Almaty",
  currency: { code: "KZT", fromLabel: "от" },
  phone: {
    countryCode: "+7",
    mask: "+7 (###) ###-##-##",
    placeholder: "+7 (700) 000-00-00",
    nationalDigits: 10,
  },
  map: {
    provider: "2gis",
    openLabel: "Открыть в 2GIS",
    routeLabel: "Построить маршрут",
  },
  legal: {
    privacyLawName:
      "Закон Республики Казахстан от 21 мая 2013 года № 94-V «О персональных данных и их защите»",
    consentText: "Я согласен(на) на обработку персональных данных",
  },
  weekStartsOn: 1,
};
