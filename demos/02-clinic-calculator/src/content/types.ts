export interface ImageAsset {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
}

/* ---------- Калькулятор ---------- */

export interface CalcOption {
  id: string;
  label: string;
  note?: string;
  /** Цена за единицу (за зуб / за курс) */
  price: number;
}

export interface CalcAddon {
  id: string;
  label: string;
  note?: string;
  /** Цена за единицу, если perUnit, иначе — разово */
  price: number;
  perUnit?: boolean;
}

export interface CalcTreatment {
  id: string;
  name: string;
  short: string;
  /** Подпись количества: «Сколько зубов?» или null, если количество не нужно */
  unitLabel: string | null;
  unitMax: number;
  /** Вопрос для выбора варианта */
  optionLabel: string;
  options: CalcOption[];
  addons: CalcAddon[];
  /** Срок лечения для подсказки */
  duration: string;
}

export interface ClinicContent {
  vertical: "clinic";
  brand: { name: string; shortName: string; tagline: string; demoNote: string; license: string };
  contacts: {
    city: string;
    citySlug: string;
    address: string;
    addressNote: string;
    phone: string;
    phoneHref: string;
    /** Ссылки на мессенджеры и соцсети. Пустая строка — ссылка не показывается. */
    whatsapp: string;
    telegram: string;
    instagram: string;
    hours: string;
    lat: number;
    lon: number;
    howToFind: string;
  };
  seo: {
    homeTitle: string;
    homeDescription: string;
    calcTitle: string;
    calcDescription: string;
    thanksTitle: string;
    privacyTitle: string;
    notFoundTitle: string;
  };
  nav: { label: string; href: string }[];
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    image: ImageAsset;
    facts: { value: string; label: string }[];
  };
  services: { id: string; name: string; text: string; priceFrom: number; calcId?: string }[];
  calculator: {
    title: string;
    note: string;
    /** Разброс итоговой цены, ± доля (0.1 = ±10 %) */
    spread: number;
    installmentMonths: number;
    treatments: CalcTreatment[];
  };
  trust: { title: string; text: string }[];
  doctors: { name: string; role: string; experience: string; focus: string }[];
  steps: { title: string; text: string }[];
  gallery: ImageAsset[];
  faq: { q: string; a: string }[];
  leadForm: {
    title: string;
    text: string;
    responsePromise: string;
    nameLabel: string;
    phoneLabel: string;
    commentLabel: string;
    submit: string;
  };
  ui: {
    cta: string;
    ctaShort: string;
    home: string;
    menu: string;
    close: string;
    privacyLink: string;
    pricesNote: string;
    madeBy: string;
  };
}
