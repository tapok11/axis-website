export interface ImageAsset {
  src: string;
  alt: string;
  /** Подпись под фото (необязательно) */
  caption?: string;
  width: number;
  height: number;
}

export interface ServiceCategory {
  id: string;
  name: string;
}

export interface Service {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  priceFrom: number;
  durationMin: number;
}

export interface Master {
  id: string;
  name: string;
  role: string;
  about: string;
  categoryIds: string[];
  /** Фото работы мастера (не портрет) */
  cover: ImageAsset;
  /** Рабочие дни: 0 — вс, 1 — пн … 6 — сб */
  workDays: number[];
}

export interface FaqItem {
  q: string;
  a: string;
}

export type Vertical = "salon" | "barber";

export interface StudioContent {
  /** Тип заведения: определяет цветовую тему (см. globals.css) */
  vertical: Vertical;
  brand: {
    name: string;
    shortName: string;
    tagline: string;
    demoNote: string;
  };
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
    openHour: number;
    closeHour: number;
    lat: number;
    lon: number;
    howToFind: string;
  };
  seo: {
    homeTitle: string;
    homeDescription: string;
    bookingTitle: string;
    bookingDescription: string;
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
    facts: string[];
  };
  categories: ServiceCategory[];
  services: Service[];
  howItWorks: { title: string; text: string }[];
  masters: Master[];
  works: ImageAsset[];
  why: { title: string; text: string }[];
  faq: FaqItem[];
  finalCta: { title: string; text: string; button: string };
  leadForm: {
    title: string;
    text: string;
    responsePromise: string;
    nameLabel: string;
    phoneLabel: string;
    commentLabel: string;
    submit: string;
  };
  booking: {
    steps: { title: string; description: string }[];
    anyMaster: string;
    anyMasterNote: string;
    noSlots: string;
    confirmPromise: string;
    submit: string;
  };
  ui: {
    bookNow: string;
    book: string;
    home: string;
    back: string;
    next: string;
    menu: string;
    close: string;
    minutesShort: string;
    hoursShort: string;
    privacyLink: string;
    pricesNote: string;
    madeBy: string;
  };
}
