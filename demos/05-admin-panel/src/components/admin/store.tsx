"use client";

import { createContext, useContext, useReducer, type ReactNode } from "react";
import { content, fill, text } from "@/content";
import type { Booking, BookingStatus, CatalogItem, Channel, FeedEvent, FeedKind, LiveEvent, ReminderClient, Review } from "@/content";
import { clock, formatMoney } from "@/lib/format";

/**
 * Состояние демо целиком в памяти вкладки: без сервера, без localStorage.
 * Перезагрузка страницы = чистое демо (так и сказано в подвале).
 */
export interface Toast {
  id: number;
  text: string;
  tone: "good" | "info";
}

export interface State {
  business: { name: string; owner: string };
  notify: Channel;
  hints: boolean;
  bookings: Booking[];
  freeWindows: number;
  catalog: CatalogItem[];
  reviews: Review[];
  reviewStats: { newIn2gis: number; intercepted: number; asked: number; toGis: number; inside: number };
  reminders: { auto: boolean; channel: Channel; clients: ReminderClient[]; sent: number };
  returned: number;
  returnedRevenue: number;
  feed: FeedEvent[];
  toasts: Toast[];
  live: number;
  booted: boolean;
}

type Action =
  | { type: "boot"; now: number }
  | { type: "status"; id: string; status: BookingStatus }
  | { type: "add"; client: string; serviceId: string; master: string; time: string; now: number }
  | { type: "price"; id: string; price: number; now: number }
  | { type: "available"; id: string; available: boolean; now: number }
  | { type: "rate"; client: string; rating: number; text?: string; now: number }
  | { type: "resolve"; id: string }
  | { type: "remind"; ids: string[] }
  | { type: "auto"; on: boolean }
  | { type: "remindChannel"; channel: Channel }
  | { type: "notify"; channel: Channel }
  | { type: "business"; patch: Partial<State["business"]> }
  | { type: "hints"; on: boolean }
  | { type: "live"; now: number }
  | { type: "toast"; text: string; tone?: Toast["tone"] }
  | { type: "untoast"; id: number }
  | { type: "reset"; now: number };

const initial: State = {
  business: { name: content.business.name, owner: content.business.owner },
  notify: "whatsapp",
  hints: true,
  bookings: content.bookings,
  freeWindows: content.business.freeWindows,
  catalog: content.catalog,
  reviews: content.reviews.log,
  reviewStats: { newIn2gis: content.reviews.newIn2gis, intercepted: content.reviews.intercepted, asked: content.reviews.asked, toGis: content.reviews.toGis, inside: content.reviews.inside },
  reminders: { auto: content.reminders.auto, channel: content.reminders.channel, clients: content.reminders.clients, sent: content.reminders.sentThisMonth },
  returned: content.reminders.returned,
  returnedRevenue: content.reminders.returnedRevenue,
  feed: content.feed,
  toasts: [],
  live: 0,
  booted: false,
};

let seq = 0;
const nextId = (p: string) => `${p}${++seq}`;

export const channelName = (c: Channel) => (c === "whatsapp" ? "WhatsApp" : "Telegram");

export const itemById = (catalog: CatalogItem[], id?: string) => catalog.find((c) => c.id === id);
export const itemName = (catalog: CatalogItem[], id?: string) => itemById(catalog, id)?.name ?? "";

const pushFeed = (state: State, kind: FeedKind, line: string, now: number): FeedEvent[] =>
  [{ id: nextId("f"), kind, text: line, time: clock(new Date(now)) }, ...state.feed].slice(0, 12);

const toast = (state: State, line: string, tone: Toast["tone"] = "good"): Toast[] => [...state.toasts, { id: ++seq, text: line, tone }].slice(-3);

/** Оценка от клиента: 4–5 ★ — в 2GIS, 1–3 ★ — остаётся внутри */
function addReview(state: State, client: string, rating: number, line: string | undefined, now: number): State {
  const good = rating >= 4;
  const review: Review = { id: nextId("r"), client, rating, text: line, minutesAgo: 0, at: now, route: good ? "public" : "private" };
  return {
    ...state,
    reviews: [review, ...state.reviews],
    reviewStats: {
      asked: state.reviewStats.asked + 1,
      newIn2gis: state.reviewStats.newIn2gis + (good ? 1 : 0),
      toGis: state.reviewStats.toGis + (good ? 1 : 0),
      inside: state.reviewStats.inside + (good ? 0 : 1),
      intercepted: state.reviewStats.intercepted + (good ? 0 : 1),
    },
    feed: pushFeed(
      state,
      good ? "review-good" : "review-bad",
      good ? `Оценка ${rating}★ от ${client} — отправили ссылку на отзыв в 2GIS` : `Перехвачена оценка ${rating}★ от ${client} — ждёт вашего ответа`,
      now,
    ),
  };
}

function applyLive(state: State, ev: LiveEvent, now: number): State {
  if (ev.type === "review") return addReview(state, ev.client, ev.rating, ev.text, now);
  const service = itemById(state.catalog, ev.serviceId);
  if (ev.type === "return") {
    return {
      ...state,
      returned: state.returned + 1,
      returnedRevenue: state.returnedRevenue + (service?.price ?? 0),
      feed: pushFeed(state, "return", `${ev.client} записалась по напоминанию — ${service?.name ?? ""}`, now),
    };
  }
  // Запись с сайта: время, занятое вручную, повторно не занимаем (защита от двойной брони)
  if (state.bookings.some((b) => b.time === ev.time && b.status !== "cancelled") || !service?.available) return state;
  const booking: Booking = { id: nextId("b"), kind: "booking", time: ev.time, client: ev.client, phone: ev.phone, serviceId: ev.serviceId, master: ev.master, total: service.price, status: "pending", source: "site" };
  return {
    ...state,
    bookings: sortByTime([...state.bookings, booking]),
    freeWindows: Math.max(state.freeWindows - 1, 0),
    feed: pushFeed(state, "booking", `Новая запись на ${ev.time} — ${service.name} · ушла в ${channelName(state.notify)}`, now),
  };
}

const sortByTime = (list: Booking[]) => [...list].sort((a, b) => a.time.localeCompare(b.time));

function reducer(state: State, a: Action): State {
  switch (a.type) {
    case "boot": {
      if (state.booted) return state;
      const feed = state.feed.map((f, i) => ({ ...f, time: clock(new Date(a.now - (content.feedMinutesAgo[i] ?? 0) * 60000)) }));
      return { ...state, feed, booted: true };
    }
    case "status": {
      const b = state.bookings.find((x) => x.id === a.id);
      if (!b || b.status === a.status) return state;
      // Вернуть отменённую запись можно, только если её время никто не занял
      const clash = b.kind === "booking" && b.status === "cancelled" && state.bookings.some((x) => x.id !== b.id && x.kind === "booking" && x.time === b.time && x.status !== "cancelled");
      if (clash) return { ...state, toasts: toast(state, fill(text.bookings.toastTaken, { time: b.time }), "info") };
      const ch = channelName(state.notify);
      const msg =
        a.status === "confirmed" ? text.bookings.toastConfirm : a.status === "cancelled" ? text.bookings.toastCancel : text.bookings.toastRestore;
      const windows = a.status === "cancelled" ? 1 : b.status === "cancelled" ? -1 : 0;
      return {
        ...state,
        bookings: state.bookings.map((x) => (x.id === a.id ? { ...x, status: a.status } : x)),
        freeWindows: b.kind === "booking" ? Math.max(state.freeWindows + windows, 0) : state.freeWindows,
        toasts: toast(state, fill(msg, { client: b.client, channel: ch })),
      };
    }
    case "add": {
      const service = itemById(state.catalog, a.serviceId);
      if (!service || state.bookings.some((b) => b.time === a.time && b.status !== "cancelled")) return state;
      const booking: Booking = { id: nextId("b"), kind: "booking", time: a.time, client: a.client, phone: "—", serviceId: a.serviceId, master: a.master, total: service.price, status: "confirmed", source: "admin" };
      const ch = channelName(state.notify);
      return {
        ...state,
        bookings: sortByTime([...state.bookings, booking]),
        freeWindows: Math.max(state.freeWindows - 1, 0),
        feed: pushFeed(state, "booking", fill(text.add.feed, { time: a.time, service: service.name }), a.now),
        toasts: toast(state, fill(text.add.toast, { client: a.client, time: a.time, channel: ch })),
      };
    }
    case "price": {
      const item = itemById(state.catalog, a.id);
      if (!item || item.price === a.price) return state;
      return {
        ...state,
        catalog: state.catalog.map((c) => (c.id === a.id ? { ...c, price: a.price } : c)),
        feed: pushFeed(state, "price", fill(text.prices.feedPrice, { name: item.name, from: formatMoney(item.price), to: formatMoney(a.price) }), a.now),
      };
    }
    case "available": {
      const item = itemById(state.catalog, a.id);
      if (!item || item.available === a.available) return state;
      return {
        ...state,
        catalog: state.catalog.map((c) => (c.id === a.id ? { ...c, available: a.available } : c)),
        feed: pushFeed(state, "price", fill(a.available ? text.prices.feedBack : text.prices.feedStop, { name: item.name }), a.now),
      };
    }
    case "rate":
      return addReview(state, a.client, a.rating, a.text, a.now);
    case "resolve": {
      const r = state.reviews.find((x) => x.id === a.id);
      if (!r) return state;
      return {
        ...state,
        reviews: state.reviews.map((x) => (x.id === a.id ? { ...x, resolved: true } : x)),
        toasts: toast(state, fill(text.reviews.toastResolve, { client: r.client })),
      };
    }
    case "remind": {
      const targets = state.reminders.clients.filter((c) => a.ids.includes(c.id) && !c.sent);
      if (!targets.length) return state;
      const ch = channelName(state.reminders.channel);
      const line = targets.length === 1 ? fill(text.reminders.toast, { channel: ch, client: targets[0].client }) : fill(text.reminders.toastAll, { n: targets.length, channel: ch });
      return {
        ...state,
        reminders: {
          ...state.reminders,
          sent: state.reminders.sent + targets.length,
          clients: state.reminders.clients.map((c) => (a.ids.includes(c.id) ? { ...c, sent: true } : c)),
        },
        toasts: toast(state, line),
      };
    }
    case "auto":
      return {
        ...state,
        reminders: { ...state.reminders, auto: a.on },
        toasts: toast(state, fill(text.reminders.toastAuto, { state: a.on ? text.reminders.on : text.reminders.off }), "info"),
      };
    case "remindChannel":
      return { ...state, reminders: { ...state.reminders, channel: a.channel } };
    case "notify":
      return { ...state, notify: a.channel };
    case "business":
      return { ...state, business: { ...state.business, ...a.patch } };
    case "hints":
      return { ...state, hints: a.on };
    case "live": {
      const ev = content.live[state.live];
      if (!ev) return state;
      return { ...applyLive(state, ev, a.now), live: state.live + 1 };
    }
    case "toast":
      return { ...state, toasts: toast(state, a.text, a.tone) };
    case "untoast":
      return { ...state, toasts: state.toasts.filter((t) => t.id !== a.id) };
    case "reset":
      return reducer(reducer({ ...initial, toasts: [] }, { type: "boot", now: a.now }), { type: "toast", text: text.toastReset, tone: "info" });
  }
}

const Ctx = createContext<{ state: State; dispatch: (a: Action) => void } | null>(null);

export function AdminProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initial);
  return <Ctx.Provider value={{ state, dispatch }}>{children}</Ctx.Provider>;
}

export function useAdmin() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useAdmin вне AdminProvider");
  return ctx;
}
