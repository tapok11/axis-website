export type ProductArt = "cake" | "bento" | "eclair" | "macaron" | "cupcake" | "zephyr" | "box" | "slice" | "truffle";

export interface Product {
  id: string;
  category: string;
  name: string;
  /** Вес или количество в упаковке */
  size: string;
  text: string;
  price: number;
  /** Нужен предзаказ минимум за день */
  preorder?: boolean;
  badge?: string;
  art: ProductArt;
  /** Цвета иллюстрации: основа, крем, декор */
  colors: [string, string, string];
  /** Описание картинки для скринридеров */
  alt: string;
}

export interface ShopContent {
  brand: { name: string; tagline: string; city: string };
  seo: {
    homeTitle: string;
    homeDescription: string;
    checkoutTitle: string;
    checkoutDescription: string;
    thanksTitle: string;
    privacyTitle: string;
    notFoundTitle: string;
  };
  hero: { eyebrow: string; title: string; text: string; facts: string[] };
  categories: { id: string; label: string }[];
  products: Product[];
  delivery: {
    fee: number;
    freeFrom: number;
    minOrder: number;
    slots: string[];
    /** Последний час, когда ещё можно заказать «на сегодня» (за 2 часа до слота) */
    leadHours: number;
    zones: string;
  };
  contacts: { address: string; hours: string; citySlug: string; lat: number; lon: number };
  faq: { q: string; a: string }[];
}

/** Надписи интерфейса магазина. Подстановки вида {n}, {price}. Формы множественного числа: [один, несколько, много]. */
export interface UiText {
  skipLink: string;
  navMain: string;
  navFooter: string;
  breadcrumbs: string;
  home: string;
  toHome: string;
  logoLabel: string;
  logoLetter: string;
  honeypot: string;
  consentJoin: string;
  privacyLink: string;
  siteName: string;
  nav: { catalog: string; delivery: string; faq: string };
  itemForms: [string, string, string];
  sticky: { open: string; checkout: string; deliveryFrom: string; choose: string };
  qty: { group: string; less: string; more: string };
  cart: {
    title: string;
    close: string;
    emptyTitle: string;
    emptyText: string;
    openCatalog: string;
    toFree: string;
    freeDelivery: string;
    preorder: string;
    items: string;
    nextStep: string;
    minOrder: string;
    checkout: string;
    button: string;
    buttonAria: string;
  };
  thanks: {
    metaDescription: string;
    titleNumbered: string;
    title: string;
    textNamed: string;
    text: string;
    delivery: string;
    pickup: string;
    free: string;
    total: string;
    demoNote: string;
    backToCatalog: string;
  };
  checkout: {
    title: string;
    errors: { rate_limited: string; slot_taken: string; min_order: string; validation: string; server_error: string };
    emptyTitle: string;
    emptyText: string;
    toCatalog: string;
    nameError: string;
    phoneError: string;
    addressError: string;
    slotError: string;
    consentError: string;
    how: string;
    when: string;
    contacts: string;
    address: string;
    addressPlaceholder: string;
    preorderNote: string;
    slotsLabel: string;
    name: string;
    phone: string;
    comment: string;
    commentPlaceholder: string;
    summary: string;
    moreToFree: string;
    payment: string;
    sending: string;
    submit: string;
    promise: string;
  };
  days: [string, string, string];
  sections: {
    faq: { eyebrow: string; title: string };
    catalog: { eyebrow: string; title: string; categories: string; preorder: string; toCart: string };
    delivery: { eyebrow: string; title: string; zoneTitle: string; zoneText: string; pickupTitle: string; pickupText: string; slotsTitle: string; slotsText: string };
  };
  footer: { sections: string; catalog: string; delivery: string; checkout: string; info: string; privacy: string; demo: string; madeBy: string };
  heroCtas: { choose: string; delivery: string };
  mapTitle: string;
  mapShow: string;
  notFound: { description: string; title: string; text: string; catalog: string };
  og: { line1: string; line2: string; tags: string[] };
  privacy: { description: string; title: string; edition: string; sections: { h: string; p?: string; list?: string[] }[] };
}
