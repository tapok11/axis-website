/** Типы демо-данных админки. Сами данные и надписи — в src/content/<рынок>/admin.ts. */
export type Channel = "whatsapp" | "telegram";

export type BookingStatus = "pending" | "confirmed" | "cancelled";

export interface Booking {
  id: string;
  /** booking — запись к мастеру, order — заказ товара */
  kind: "booking" | "order";
  time: string;
  client: string;
  /** Номер показываем частично: в демо он вымышленный */
  phone: string;
  /** Для записи — id услуги, для заказа — текст состава */
  serviceId?: string;
  master?: string;
  orderText?: string;
  total: number;
  status: BookingStatus;
  source: "site" | "admin" | "bot";
}

export interface CatalogItem {
  id: string;
  group: "services" | "goods";
  name: string;
  /** Длительность или объём */
  meta: string;
  price: number;
  available: boolean;
  /** Для услуг: через сколько дней обычно пора повторить */
  cycleDays?: number;
}

export interface Review {
  id: string;
  client: string;
  rating: number;
  text?: string;
  minutesAgo: number;
  /** Момент появления в демо (мс) — для новых оценок, время считается от него */
  at?: number;
  /** public — клиенту ушла ссылка на отзыв в 2GIS; private — оценка осталась в админке */
  route: "public" | "private";
  resolved?: boolean;
}

export interface ReminderClient {
  id: string;
  client: string;
  serviceId: string;
  daysAgo: number;
  sent?: boolean;
}

export type FeedKind = "booking" | "order" | "review-good" | "review-bad" | "return" | "price" | "system";

export interface FeedEvent {
  id: string;
  kind: FeedKind;
  text: string;
  /** Время события «ЧЧ:ММ» — подставляется при появлении */
  time: string;
}

/** Сценарий «живой» ленты: что происходит в демо само, пока клиент смотрит */
export type LiveEvent =
  | { type: "booking"; client: string; phone: string; serviceId: string; master: string; time: string }
  | { type: "review"; client: string; rating: number; text?: string }
  | { type: "return"; client: string; serviceId: string };
