/**
 * Всё, что зависит от страны/рынка, описывается здесь.
 * Чтобы запустить демку на другом рынке (например, США), достаточно
 * добавить новый файл в src/config/markets/ и свой контент в src/content/.
 */
export type MapProvider = "2gis" | "google";

export interface MarketConfig {
  /** Код рынка: используется в NEXT_PUBLIC_MARKET */
  id: string;
  /** BCP-47 локаль для форматирования дат и чисел */
  locale: string;
  /** Атрибут <html lang> */
  htmlLang: string;
  /** Локаль для og:locale */
  ogLocale: string;
  /** Часовой пояс заведения (IANA) */
  timeZone: string;
  currency: {
    code: string;
    /** Показывать «от» перед ценой */
    fromLabel: string;
  };
  phone: {
    /** Код страны, например +7 */
    countryCode: string;
    /** Маска ввода: # — цифра */
    mask: string;
    /** Пример для placeholder */
    placeholder: string;
    /** Количество цифр после кода страны */
    nationalDigits: number;
  };
  map: {
    provider: MapProvider;
    /** Подпись кнопки «открыть карту» */
    openLabel: string;
    routeLabel: string;
  };
  legal: {
    /** Закон о персональных данных, на который ссылается политика */
    privacyLawName: string;
    /** Текст согласия под формой */
    consentText: string;
  };
  /** Первый день недели: 1 — понедельник, 0 — воскресенье */
  weekStartsOn: 0 | 1;
}
