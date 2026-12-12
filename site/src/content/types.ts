export interface DemoLink {
  label: string;
  /** Имя переменной окружения с адресом демки на Vercel */
  env: "salon" | "barber" | "clinic" | "clinicCalc" | "autopilot" | "shop";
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
  mockup: "beauty" | "clinic" | "autopilot" | "shop";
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
  demos: DemoCase[];
  directions: Direction[];
  standard: { title: string; items: string[]; security: string[] };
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
