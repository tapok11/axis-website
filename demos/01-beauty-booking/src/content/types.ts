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

/**
 * Общие надписи интерфейса (одни на рынок, для салона и барбершопа).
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
  sections: {
    services: { eyebrow: string; title: string; tabsLabel: string };
    how: { eyebrow: string; title: string };
    masters: { eyebrow: string; title: string; aside: string; bookWith: string };
    works: { eyebrow: string; title: string; aside: string };
    why: { eyebrow: string; title: string };
    faq: { eyebrow: string; title: string };
    lead: { eyebrow: string };
    contacts: { eyebrow: string; title: string; address: string; howToFind: string; hours: string; phone: string };
  };
  footer: { sections: string; booking: string; hours: string; contact: string; privacy: string };
  call: string;
  mapTitle: string;
  mapShow: string;
  errors: { name: string; phone: string; consent: string };
  sending: string;
  booking: {
    pageTitle: string;
    chooseService: string;
    chooseMaster: string;
    chooseTime: string;
    dateLabel: string;
    today: string;
    /** Подпись для неактивного дня в календаре (выходной по графику) */
    dayOff: string;
    loadingSlots: string;
    slotsError: string;
    retry: string;
    contactTitle: string;
    sending: string;
    summary: string;
    service: string;
    master: string;
    dateTime: string;
    price: string;
    done: string;
  };
  bookingThanks: {
    metaTitle: string;
    metaDescription: string;
    titleNamed: string;
    title: string;
    service: string;
    master: string;
    when: string;
    where: string;
    detailsSoon: string;
    waiting: string;
    addToCalendar: string;
    calendarDescription: string;
  };
  thanks: { metaDescription: string; crumb: string; title: string; textBefore: string; textStrong: string; textAfter: string; noWait: string };
  notFound: { metaDescription: string; title: string; text: string };
  privacy: {
    metaDescription: string;
    title: string;
    note: string;
    sections: { h: string; p?: string; list?: string[] }[];
  };
  apiErrors: { slot_taken: string; rate_limited: string; validation: string; server_error: string; network: string };
}
