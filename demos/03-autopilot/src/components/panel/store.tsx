"use client";

import { createContext, useContext, useReducer, type ReactNode } from "react";
import {
  clients as seedClients,
  defaultTemplates,
  reviewLog as seedLog,
  services,
  text,
  type Channel,
  type Client,
  type ReviewEvent,
} from "@/data/demo";

export interface Settings {
  channel: Channel;
  threshold: number; // оценка, начиная с которой оценка считается высокой
  delayHours: number; // через сколько часов после визита спросить
  templates: typeof defaultTemplates;
  cycles: Record<string, number>;
}

export interface Toast {
  id: number;
  text: string;
}

interface State {
  clients: Client[];
  log: ReviewEvent[];
  settings: Settings;
  toasts: Toast[];
  remindersSent: number;
}

type Action =
  | { type: "remind"; ids: string[] }
  | { type: "review"; event: ReviewEvent }
  | { type: "resolve"; id: string }
  | { type: "settings"; patch: Partial<Settings> }
  | { type: "template"; key: keyof Settings["templates"]; value: string }
  | { type: "cycle"; id: string; days: number }
  | { type: "toast"; text: string }
  | { type: "untoast"; id: number }
  | { type: "reset" };

const initial: State = {
  clients: seedClients,
  log: seedLog,
  settings: {
    channel: "whatsapp",
    threshold: 4,
    delayHours: 2,
    templates: defaultTemplates,
    cycles: Object.fromEntries(services.map((s) => [s.id, s.cycleDays])),
  },
  toasts: [],
  remindersSent: 0,
};

let toastId = 0;

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "remind":
      return {
        ...state,
        clients: state.clients.map((c) => (action.ids.includes(c.id) ? { ...c, reminded: true } : c)),
        remindersSent: state.remindersSent + action.ids.length,
      };
    case "review":
      return { ...state, log: [action.event, ...state.log.filter((e) => e.id !== action.event.id)] };
    case "resolve":
      return { ...state, log: state.log.map((e) => (e.id === action.id ? { ...e, resolved: true } : e)) };
    case "settings":
      return { ...state, settings: { ...state.settings, ...action.patch } };
    case "template":
      return { ...state, settings: { ...state.settings, templates: { ...state.settings.templates, [action.key]: action.value } } };
    case "cycle":
      return { ...state, settings: { ...state.settings, cycles: { ...state.settings.cycles, [action.id]: action.days } } };
    case "toast":
      return { ...state, toasts: [...state.toasts, { id: ++toastId, text: action.text }] };
    case "untoast":
      return { ...state, toasts: state.toasts.filter((t) => t.id !== action.id) };
    case "reset":
      return { ...initial, toasts: [{ id: ++toastId, text: text.settings.resetToast }] };
  }
}

const Ctx = createContext<{ state: State; dispatch: (a: Action) => void } | null>(null);

export function PanelProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initial);
  return <Ctx.Provider value={{ state, dispatch }}>{children}</Ctx.Provider>;
}

export function usePanel() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("usePanel вне PanelProvider");
  return ctx;
}

/* ---------- Вычисления ---------- */

export const serviceName = (id: string) => services.find((s) => s.id === id)?.name ?? id;

export type ClientStatus = "due" | "soon" | "ok" | "reminded";

export function clientStatus(c: Client, cycles: Record<string, number>): ClientStatus {
  if (c.reminded) return "reminded";
  const cycle = cycles[c.serviceId] ?? 30;
  if (c.daysAgo >= cycle) return "due";
  if (c.daysAgo >= cycle - 5) return "soon";
  return "ok";
}

export function fill(template: string, vars: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? `{${k}}`));
}

export const channelName = (c: Channel) => (c === "whatsapp" ? "WhatsApp" : "Telegram");

export function ago(minutes: number) {
  if (minutes < 60) return fill(text.units.minAgo, { n: minutes });
  const h = Math.round(minutes / 60);
  if (h < 24) return fill(text.units.hAgo, { n: h });
  return fill(text.units.dAgo, { n: Math.round(h / 24) });
}
