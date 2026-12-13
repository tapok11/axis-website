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
    /** Шаг округления итоговой цены (по умолчанию 1000) и платежа в месяц (по умолчанию 100) */
    roundStep?: number;
    monthlyStep?: number;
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

/**
 * Общие надписи интерфейса (одни на рынок).
 * В privacy можно использовать подстановки {brand}, {address}, {law}, {phone}.
 */
export interface UiText {
  skipLink: string;
  navMain: string;
  navMobile: string;
  navFooter: string;
  breadcrumbs: string;
  toHome: string;
  logoHome: string;
  honeypot: string;
  consentJoin: string;
  hoursShort: string;
  minutesShort: string;
  priceFixed: string;
  sections: {
    services: { eyebrow: string; title: string; calc: string };
    how: { eyebrow: string; title: string };
    trust: { eyebrow: string; title: string };
    doctors: { eyebrow: string; title: string; aside: string; experience: string; focus: string };
    works: { eyebrow: string; title: string; aside: string };
    faq: { eyebrow: string; title: string };
    lead: { eyebrow: string };
    contacts: { eyebrow: string; title: string; address: string; howToFind: string; hours: string; phone: string };
  };
  footer: { sections: string; calculator: string; hours: string; contact: string; privacy: string };
  call: string;
  mapTitle: string;
  mapShow: string;
  errors: { name: string; phone: string; consent: string };
  sending: string;
  calc: {
    pageCrumb: string;
    pageTitle: string;
    what: string;
    less: string;
    more: string;
    perUnit: string;
    extras: string;
    approx: string;
    planShort: string;
    estimate: string;
    installment: string;
    quantity: string;
    duration: string;
    formTitle: string;
    submit: string;
  };
  thanks: { metaDescription: string; crumb: string; title: string; textBefore: string; textStrong: string; textAfter: string; next: string };
  notFound: { metaDescription: string; title: string; text: string };
  privacy: {
    metaDescription: string;
    title: string;
    note: string;
    sections: { h: string; p?: string; list?: string[] }[];
  };
  apiErrors: Record<"rate_limited" | "validation" | "bad_calc" | "server_error" | "network", string>;
}
