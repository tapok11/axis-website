/** Типы демо-данных и надписей панели. Данные и тексты — в src/content/<рынок>/demo.ts. */
export type Channel = "telegram" | "whatsapp";

export interface ServiceCycle {
  id: string;
  name: string;
  /** Через сколько дней обычно пора повторить услугу */
  cycleDays: number;
}

export interface Client {
  id: string;
  name: string;
  phoneTail: string;
  serviceId: string;
  master: string;
  daysAgo: number;
  visits: number;
  /** Последняя оценка после визита, если была */
  rating?: number;
  reminded?: boolean;
}

export interface ReviewEvent {
  id: string;
  client: string;
  rating: number;
  minutesAgo: number;
  /** public — клиент получил ссылку на отзыв на картах; private — оценка ушла владельцу; waiting — ждём оценку */
  route: "public" | "private" | "waiting";
  text?: string;
  /** Владелец связался с клиентом */
  resolved?: boolean;
}

export interface Templates {
  review: string;
  positive: string;
  negative: string;
  reminder: string;
}

/** Надписи панели. В строках можно использовать подстановки вида {n}. */
export interface PanelText {
  meta: { title: string; description: string; ogAlt: string; ogTitle: string; ogSubtitle: string; ogFooter: string };
  skipLink: string;
  brand: { name: string; sub: string; place: string };
  tabs: { overview: string; reviews: string; returns: string; settings: string };
  navLabel: string;
  demoBadge: string;
  activePill: string;
  footerNote: string;
  privacyLink: string;
  madeBy: string;
  /** Открывающая и закрывающая кавычки для цитат */
  quotes: [string, string];
  units: { minAgo: string; hAgo: string; dAgo: string; justNow: string; days: string; daysAgo: string; cycle: string };
  overview: {
    growth: string;
    growthHint: string;
    publicCount: string;
    publicHint: string;
    avg: string;
    avgHint: string;
    flagged: string;
    flaggedHint: string;
    chartTitle: string;
    chartSub: string;
    todo: string;
    remindDue: string;
    remindDueHint: string;
    important: string;
    negatives: string;
    negativesHint: string;
    sentThisSession: string;
  };
  chart: { connected: string };
  bot: {
    simTitle: string;
    restart: string;
    botSuffix: string;
    avatar: string;
    rateLabel: string;
    outOf: string;
    feedbackLabel: string;
    feedbackPlaceholder: string;
    showAgain: string;
    tryHint: string;
    reviewButton: string;
    thanksFeedback: string;
    toastPublic: string;
    toastLowAlert: string;
    toastFeedback: string;
    flowTitle: string;
    flowStep1: string;
    flowStep1Text: string;
    flowHigh: string;
    flowHighText: string;
    flowLow: string;
    flowLowText: string;
    logTitle: string;
    ratingAria: string;
    contacted: string;
    toastContacted: string;
    badgePublic: string;
    badgeWaiting: string;
    badgeResolved: string;
    badgePrivate: string;
    demoClient: { name: string; master: string };
  };
  returns: {
    filters: { due: string; soon: string; reminded: string; all: string; ok: string };
    baseTitle: string;
    baseSub: string;
    remindAll: string;
    allReminded: string;
    filterLabel: string;
    searchLabel: string;
    searchPlaceholder: string;
    clientsLabel: string;
    empty: string;
    toastOne: string;
    toastMany: string;
    previewTitle: string;
    visits: string;
    lastRating: string;
    messageIn: string;
    alreadySent: string;
    send: string;
    autoNote: string;
    pick: string;
  };
  settings: {
    channelTitle: string;
    channelSub: string;
    whatsappHint: string;
    telegramHint: string;
    rulesTitle: string;
    thresholdLabel: string;
    threshold4: string;
    threshold5: string;
    delayLabel: string;
    nextDay: string;
    afterVisit: string;
    cyclesTitle: string;
    cyclesSub: string;
    textsTitle: string;
    textsSub: string;
    reset: string;
    resetToast: string;
    templates: Record<keyof Templates, { title: string; hint: string }>;
  };
  notFound: { title: string; description: string; heading: string; text: string; home: string; bot: string };
  privacy: { title: string; description: string; heading: string; note: string; crumbs: string; home: string; sections: { h: string; p?: string; list?: string[] }[] };
}

export interface PanelContent {
  /** true — довольных ведём на карты, недовольных к владельцу (Казахстан, 2GIS).
   * false — ссылку на отзыв получают все, низкая оценка дополнительно уведомляет владельца
   * (Google и законы ЕС запрещают отбирать только хорошие отзывы). */
  reviewGating: boolean;
  services: ServiceCycle[];
  clients: Client[];
  reviewLog: ReviewEvent[];
  returnsByMonth: { month: string; value: number; autopilot: boolean }[];
  defaultTemplates: Templates;
  studioInfo: { name: string; reviewUrl: string; bookingUrl: string };
  text: PanelText;
}
