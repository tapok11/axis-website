export interface DemoLink {
  label: string;
  /** Env var name holding the demo URL on Vercel */
  env: "salon" | "barber" | "clinic" | "clinicCalc" | "autopilot" | "shop";
}

export interface DemoCase {
  id: string;
  number: string;
  kind: string;
  title: string;
  text: string;
  /** What actually works (not a mock-up) */
  works: string[];
  links: DemoLink[];
  /** One line: what to try inside the demo */
  scenario: string;
  mockup: "beauty" | "clinic" | "autopilot" | "shop";
}

export interface Direction {
  id: string;
  title: string;
  /** Short marketing hook, e.g. "Own the direct channel" */
  tag?: string;
  who: string;
  items: string[];
  /** Closest live demo for this niche */
  demo?: { label: string; href: string };
  isNew?: boolean;
}

export interface AxisContent {
  brand: { name: string; shortName: string; tagline: string };
  seo: {
    homeTitle: string;
    homeDescription: string;
    privacyTitle: string;
    legalTitle: string;
    thanksTitle: string;
    notFoundTitle: string;
  };
  nav: { label: string; href: string }[];
  ui: { cta: string; ctaShort: string; home: string; privacyLink: string; demosCta: string };
  hero: { eyebrow: string; title: string; accentWord: string; text: string; facts: string[] };
  demos: DemoCase[];
  /** Honest note about the demos (language, sample data) */
  demosNote: string;
  /** Подпись у кнопок демо про язык интерфейса; пустая — не показывать */
  demoLangLabel: string;
  /** Честная подпись у салона, пока запись не подключена */
  salonNote: string;
  marquee: string[];
  directions: Direction[];
  standard: { title: string; items: { text: string; featured?: boolean }[]; security: string[] };
  process: { title: string; text: string; result: string; time: string }[];
  /** Price and timeline guide under the steps */
  processSummary: { price: string; time: string; note: string };
  faq: { q: string; a: string }[];
  contact: {
    title: string;
    text: string;
    responsePromise: string;
    niches: string[];
    submit: string;
  };
  footer: { tagline: string; disclaimer: string };
}
