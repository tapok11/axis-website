export interface DemoLink {
  label: string;
  /** Имя переменной окружения с адресом демки на Vercel */
  env: "salon" | "barber" | "clinic" | "clinicCalc" | "autopilot" | "shop" | "admin" | "whatsapp";
}

export interface DemoCase {
  id: string;
  number: string;
  kind: string;
  title: string;
  text: string;
  /** Что работает по-настоящему, а не нарисовано */
  works: string[];
  links: DemoLink[];
  /** Одна строка: что покликать внутри демки */
  scenario: string;
  mockup: "beauty" | "clinic" | "autopilot" | "shop" | "admin" | "whatsapp";
  /** Скрыть карточку целиком, пока у её первой ссылки нет адреса (для новых демок) */
  hideWithoutUrl?: boolean;
  /** Главное сомнение покупателя и честный ответ на него */
  objection: { q: string; a: string };
}

export interface PricingPlan {
  id: string;
  title: string;
  /** Для кого тариф */
  who: string;
  /** «от 59 000 ₸» или «после созвона» */
  price: string;
  priceNote: string;
  includes: string[];
  /** От чего зависит итоговая цена */
  dependsOn: string;
  featured?: boolean;
}

export interface Pricing {
  title: string;
  text: string;
  plans: PricingPlan[];
  /** Сравнение с округлёнными ориентирами рынка — без названий конкурентов */
  comparison: {
    title: string;
    text: string;
    columns: { freelance: string; studio: string; axis: string };
    rows: { task: string; freelance: string; studio: string; axis: string }[];
    note: string;
  };
  why: { title: string; text: string };
  extras: { title: string; items: { name: string; cost: string }[] };
  payment: { title: string; items: string[] };
}

export interface Guarantee {
  title: string;
  text: string;
}

export interface Direction {
  id: string;
  title: string;
  who: string;
  items: string[];
}

export interface AxisContent {
  brand: { name: string; shortName: string; tagline: string };
  seo: {
    homeTitle: string;
    homeDescription: string;
    privacyTitle: string;
    thanksTitle: string;
    notFoundTitle: string;
  };
  nav: { label: string; href: string }[];
  ui: { cta: string; ctaShort: string; home: string; privacyLink: string; demosCta: string };
  hero: { eyebrow: string; title: string; accentWord: string; text: string; facts: string[] };
  /** Строка про основателя. {name} подставляется из NEXT_PUBLIC_FOUNDER_NAME; без неё блок скрыт */
  founder: { role: string; line: string };
  /** Подпись про демки в футере */
  demosNote: string;
  demos: DemoCase[];
  directions: Direction[];
  pricing: Pricing;
  guarantees: { title: string; text: string; items: Guarantee[] };
  process: { title: string; text: string; result: string; time: string }[];
  /** Ориентир по цене и сроку под этапами */
  processSummary: { price: string; time: string; note: string };
  faq: { q: string; a: string }[];
  contact: {
    title: string;
    text: string;
    responsePromise: string;
    niches: string[];
    submit: string;
  };
}
