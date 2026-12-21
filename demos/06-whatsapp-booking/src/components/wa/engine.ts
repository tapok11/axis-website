/**
 * Сценарий бота записи. Чистые функции без React: на вход — состояние и действие клиента,
 * на выход — новое состояние и ответы бота (их чат показывает с задержкой «печатает…»).
 * В рабочей версии этот же сценарий крутится на сервере и получает сообщения из WhatsApp Business API.
 */
import { content, fill, text } from "@/content";
import { clock, dayKey, formatMoney, hm, longDay, nowMinutes, shortDay } from "@/lib/format";
import { type Booking, freeSlots, isFree, masterById, mastersFor, serviceById } from "@/lib/schedule";

const B = content.bot;
const E = text.stage.ev;

export interface Opt {
  id: string;
  title: string;
  desc?: string;
}

export interface Msg {
  id: number;
  from: "bot" | "me";
  text: string;
  time: string;
  /** До 3 кнопок под сообщением (reply buttons WhatsApp) */
  buttons?: Opt[];
  /** Список до 10 строк (list message WhatsApp) */
  list?: { button: string; rows: Opt[] };
  /** Кнопка-ссылка */
  link?: { title: string; url: string };
  /** Сообщение по шаблону Meta (бизнес пишет первым) */
  template?: boolean;
}

export interface Ev {
  id: number;
  time: string;
  text: string;
  tone: "info" | "good" | "warn";
}

type Step = "menu" | "category" | "service" | "master" | "day" | "time" | "name" | "confirm" | "done" | "handoff" | "booking";

interface Draft {
  serviceId?: string;
  /** null — любой свободный мастер */
  masterId?: string | null;
  day?: string;
  start?: number;
  slotMaster?: string;
  /** Перенос существующей записи */
  rescheduleId?: string;
}

export interface ChatState {
  msgs: Msg[];
  events: Ev[];
  bookings: Booking[];
  step: Step;
  draft: Draft;
  name?: string;
  seq: number;
  /** id последнего сообщения бота с кнопками: только они «живые» */
  live: number;
  /** Для журнала: какой день показывать */
  focusDay: string;
}

export type Input = { kind: "opt"; opt: Opt } | { kind: "text"; text: string } | { kind: "remind" };

export function initialState(): ChatState {
  return { msgs: [], events: [], bookings: [], step: "menu", draft: {}, seq: 1, live: 0, focusDay: dayKey(0) };
}

/** Приветствие при открытии чата */
export function greeting(s: ChatState): { state: ChatState; bot: Msg[] } {
  const ctx = new Ctx(s);
  ctx.menu(B.hello);
  return ctx.done();
}

/* ---------- Внутренняя кухня ---------- */

const norm = (t: string) => t.toLowerCase().replace(/ё/g, "е").trim();
const has = (t: string, words: string[]) => words.some((w) => norm(t).includes(w));

class Ctx {
  s: ChatState;
  bot: Msg[] = [];
  constructor(s: ChatState) {
    this.s = { ...s, msgs: [...s.msgs], events: [...s.events], bookings: [...s.bookings], draft: { ...s.draft } };
  }
  id() {
    return this.s.seq++;
  }
  me(t: string) {
    this.s.msgs.push({ id: this.id(), from: "me", text: t, time: clock() });
  }
  say(t: string, extra: Partial<Msg> = {}) {
    const m: Msg = { id: this.id(), from: "bot", text: t, time: clock(), ...extra };
    if (m.buttons || m.list) this.s.live = m.id;
    this.bot.push(m);
  }
  ev(t: string, tone: Ev["tone"] = "info") {
    this.s.events.unshift({ id: this.id(), time: clock(), text: t, tone });
  }
  done() {
    return { state: this.s, bot: this.bot };
  }

  /* --- шаги --- */
  menu(t = B.menuAgain) {
    this.s.step = "menu";
    this.s.draft = {};
    this.say(t, {
      buttons: [
        { id: "menu:book", title: B.menu.book },
        { id: "menu:prices", title: B.menu.prices },
        { id: "menu:more", title: B.menu.more },
      ],
    });
  }
  more() {
    this.say(B.menu.moreTitle, {
      list: {
        button: B.menu.moreButton,
        rows: [
          { id: "menu:address", title: B.menu.address },
          { id: "menu:mine", title: B.menu.mine },
          { id: "menu:admin", title: B.menu.admin },
        ],
      },
    });
  }
  category() {
    this.s.step = "category";
    this.s.draft = {};
    this.say(B.askCategory, { buttons: content.categories.map((c) => ({ id: `cat:${c.id}`, title: c.title })) });
  }
  service(categoryId: string) {
    this.s.step = "service";
    const rows = content.services
      .filter((x) => x.categoryId === categoryId)
      .map((x) => ({ id: `svc:${x.id}`, title: x.title, desc: `${duration(x.minutes)} · ${formatMoney(x.price)}` }));
    this.say(B.askService, { list: { button: B.serviceButton, rows } });
  }
  master(serviceId: string) {
    this.s.step = "master";
    this.s.draft = { serviceId };
    const ms = mastersFor(serviceId);
    if (ms.length === 1) {
      this.s.draft.masterId = ms[0].id;
      return this.day();
    }
    const rows: Opt[] = [
      { id: "mst:any", title: B.anyMaster, desc: B.anyMasterDesc },
      ...ms.map((m) => ({ id: `mst:${m.id}`, title: m.name, desc: m.role })),
    ];
    this.say(B.askMaster, { list: { button: B.masterButton, rows } });
  }
  day(prefix?: string) {
    this.s.step = "day";
    const d = this.s.draft;
    const rows: Opt[] = [];
    for (let i = 0; i < 7; i++) {
      const key = dayKey(i);
      const n = freeSlots(d.serviceId!, d.masterId ?? null, key, this.s.bookings, i === 0 ? todayMin() : 0, d.rescheduleId).length;
      const title = i === 0 ? `${B.today}, ${shortDay(key).split(", ")[1] ?? ""}` : i === 1 ? `${B.tomorrow}, ${shortDay(key).split(", ")[1] ?? ""}` : cap(shortDay(key));
      rows.push({ id: `day:${key}`, title: title.trim().replace(/,$/, ""), desc: n ? fill(B.slotsLeft, { n }) : B.noSlotsDay });
    }
    this.say(prefix ? `${prefix}\n\n${B.askDay}` : B.askDay, { list: { button: B.dayButton, rows } });
  }
  time(day: string) {
    const d = this.s.draft;
    d.day = day;
    const slots = freeSlots(d.serviceId!, d.masterId ?? null, day, this.s.bookings, day === dayKey(0) ? todayMin() : 0, d.rescheduleId);
    if (!slots.length) return this.day(fill(B.noSlots, { day: cap(dayWord(day)) }));
    this.s.step = "time";
    // Равномерно берём до 9 окон из дня, чтобы было и утро, и вечер
    const pick = slots.length <= 9 ? slots : Array.from({ length: 9 }, (_, i) => slots[Math.round((i * (slots.length - 1)) / 8)]);
    const rows: Opt[] = pick.map((x) => ({
      id: `time:${x.start}:${x.masterId}`,
      title: hm(x.start),
      desc: d.masterId ? undefined : masterById(x.masterId).name,
    }));
    rows.push({ id: "time:other", title: B.otherDay });
    const master = d.masterId ? `, мастер ${masterById(d.masterId).name}` : "";
    this.say(fill(B.askTime, { day: dayWord(day), master }), { list: { button: B.timeButton, rows } });
  }
  askName() {
    this.s.step = "name";
    this.say(B.askName, { buttons: [{ id: `name:${content.business.clientName}`, title: fill(B.useProfileName, { name: content.business.clientName }) }] });
  }
  confirm() {
    this.s.step = "confirm";
    const d = this.s.draft;
    const svc = serviceById(d.serviceId!);
    this.say(
      fill(B.confirm, { service: svc.title, master: masterById(d.slotMaster!).name, day: cap(longDay(d.day!)), time: hm(d.start!), price: formatMoney(svc.price) }),
      {
        buttons: [
          { id: "cf:yes", title: B.confirmYes },
          { id: "cf:change", title: B.confirmChange },
          { id: "cf:cancel", title: B.confirmCancel },
        ],
      },
    );
  }
  book() {
    const d = this.s.draft;
    const svc = serviceById(d.serviceId!);
    if (!isFree(d.slotMaster!, d.day!, d.start!, svc.minutes, this.s.bookings, d.rescheduleId)) {
      this.ev(E.taken, "warn");
      this.say(B.slotTaken);
      return this.time(d.day!);
    }
    const vars = { service: svc.title, master: masterById(d.slotMaster!).name, day: dayWord(d.day!), time: hm(d.start!) };
    if (d.rescheduleId) {
      this.s.bookings = this.s.bookings.map((b) =>
        b.id === d.rescheduleId ? { ...b, day: d.day!, start: d.start!, masterId: d.slotMaster!, status: "confirmed" } : b,
      );
      this.ev(fill(E.moved, vars), "good");
      this.say(fill(B.moved, vars), { buttons: [{ id: "menu:back", title: B.menu.back }] });
    } else {
      this.s.bookings.push({ id: `b${this.id()}`, serviceId: svc.id, masterId: d.slotMaster!, day: d.day!, start: d.start!, minutes: svc.minutes, name: this.s.name!, status: "new" });
      this.ev(fill(E.booked, { ...vars, day: shortDay(d.day!) }), "good");
      this.say(fill(B.booked, { ...vars, name: this.s.name!, day: cap(longDay(d.day!)) }), {
        buttons: [
          { id: "menu:mine", title: B.menu.mine },
          { id: "menu:back", title: B.menu.back },
        ],
      });
    }
    this.s.focusDay = d.day!;
    this.s.step = "done";
    this.s.draft = {};
  }
  active() {
    return [...this.s.bookings].reverse().find((b) => b.status !== "cancelled");
  }
  mine() {
    const b = this.active();
    if (!b) {
      this.s.step = "menu";
      return this.say(B.mineNone, { buttons: [{ id: "menu:book", title: B.menu.book }, { id: "menu:back", title: B.menu.back }] });
    }
    this.s.step = "booking";
    this.say(fill(B.mine, vars(b)), { buttons: bookingButtons(b, false) });
  }
  reschedule(id: string) {
    const b = this.s.bookings.find((x) => x.id === id);
    if (!b || b.status === "cancelled") return this.mine();
    this.s.draft = { serviceId: b.serviceId, masterId: b.masterId, rescheduleId: b.id };
    this.day();
  }
  cancel(id: string) {
    this.s.bookings = this.s.bookings.map((b) => (b.id === id ? { ...b, status: "cancelled" } : b));
    this.ev(E.cancelled, "warn");
    this.s.step = "menu";
    this.say(B.cancelled, { buttons: [{ id: "menu:book", title: B.menu.book }, { id: "menu:back", title: B.menu.back }] });
  }
  confirmVisit(id: string) {
    const b = this.s.bookings.find((x) => x.id === id);
    if (!b) return this.mine();
    this.s.bookings = this.s.bookings.map((x) => (x.id === id ? { ...x, status: "confirmed" } : x));
    this.ev(E.confirmed, "good");
    this.s.step = "done";
    this.say(fill(B.reminderConfirmed, vars(b)), { buttons: [{ id: "menu:back", title: B.menu.back }] });
  }
  remind() {
    const b = this.active();
    if (!b) return;
    this.s.step = "booking";
    this.s.focusDay = b.day;
    this.ev(E.reminder);
    this.say(fill(B.reminder, { ...vars(b), day: cap(longDay(b.day)) }), { template: true, buttons: bookingButtons(b, true) });
  }
  handoff() {
    this.s.step = "handoff";
    this.ev(E.handoff, "warn");
    this.say(B.handoff, { buttons: [{ id: "menu:back", title: B.menu.back }] });
  }
  prices() {
    this.s.step = "menu";
    const list = content.categories
      .map((c) => `*${c.title}*\n` + content.services.filter((x) => x.categoryId === c.id).map((x) => `• ${x.title} — ${formatMoney(x.price)}`).join("\n"))
      .join("\n\n");
    this.say(fill(B.prices, { list }), { buttons: [{ id: "menu:book", title: B.menu.book }, { id: "menu:back", title: B.menu.back }] });
  }
  address() {
    this.s.step = "menu";
    this.say(fill(B.address, { address: content.business.address, hours: content.business.hours }), {
      link: { title: B.mapButton, url: B.mapUrl },
      buttons: [{ id: "menu:book", title: B.menu.book }, { id: "menu:back", title: B.menu.back }],
    });
  }

  /* --- обработка нажатия --- */
  option(id: string) {
    const [k, a, b] = id.split(":");
    switch (k) {
      case "menu":
        if (a === "book") return this.category();
        if (a === "prices") return this.prices();
        if (a === "more") return this.more();
        if (a === "address") return this.address();
        if (a === "mine") return this.mine();
        if (a === "admin") return this.handoff();
        return this.menu();
      case "cat":
        return this.service(a);
      case "svc":
        return this.master(a);
      case "mst":
        this.s.draft.masterId = a === "any" ? null : a;
        return this.day();
      case "day":
        return this.time(a);
      case "time":
        if (a === "other") return this.day();
        this.s.draft.start = Number(a);
        this.s.draft.slotMaster = b;
        if (this.s.draft.rescheduleId) return this.book();
        return this.s.name ? this.confirm() : this.askName();
      case "name":
        this.s.name = a;
        return this.confirm();
      case "cf":
        if (a === "yes") return this.book();
        if (a === "change") return this.time(this.s.draft.day!);
        this.ev(E.cancelled, "warn");
        this.s.step = "menu";
        return this.say(B.cancelledDraft, { buttons: [{ id: "menu:book", title: B.menu.book }, { id: "menu:back", title: B.menu.back }] });
      case "bk":
        if (a === "yes") return this.confirmVisit(b);
        if (a === "resched") return this.reschedule(b);
        return this.cancel(b);
    }
  }

  /** Свободный текст: сначала ищем совпадение с живыми кнопками, потом — намерение */
  freeText(t: string) {
    const live = this.s.msgs.findLast?.((m) => m.id === this.s.live) ?? this.s.msgs.find((m) => m.id === this.s.live);
    const opts = live ? (live.buttons ?? live.list?.rows ?? []) : [];
    const n = norm(t);

    if (this.s.step === "name") {
      const name = t.replace(/[^\p{L}\s-]/gu, "").trim().slice(0, 30);
      if (name.length >= 2) {
        this.s.name = cap(name);
        return this.confirm();
      }
    }
    if (this.s.step === "handoff" && !has(t, content.intents.hello)) return; // чат у администратора, бот молчит

    const num = /^\d{1,2}$/.test(n) ? Number(n) : 0;
    const byNum = num >= 1 && num <= opts.length ? opts[num - 1] : undefined;
    const byTime = /^\d{1,2}([:.]\d{2})?$/.test(n) && this.s.step === "time" ? opts.find((o) => o.title.startsWith(n.replace(".", ":").padStart(n.includes(":") || n.includes(".") ? 5 : 2, "0"))) : undefined;
    const byTitle = opts.find((o) => norm(o.title) === n || (n.length >= 3 && norm(o.title).includes(n)));
    const hit = byTime ?? byTitle ?? (this.s.step !== "time" ? byNum : undefined);
    if (hit) return this.option(hit.id);

    const I = content.intents;
    const b = this.active();
    // Короткое «да» / «приду» — ответ на текущий вопрос
    const words = n.split(/[^\p{L}]+/u);
    const yes = I.yes.some((w) => words.includes(w) || (w.length > 3 && n.includes(w)));
    if (yes && this.s.step === "confirm") return this.book();
    if (yes && this.s.step === "booking" && b) return this.confirmVisit(b.id);
    if (b && has(t, I.cancel)) return this.cancel(b.id);
    if (b && has(t, I.reschedule)) return this.reschedule(b.id);
    if (has(t, I.admin)) return this.handoff();
    if (has(t, I.prices)) return this.prices();
    if (has(t, I.address)) return this.address();
    if (has(t, I.mine)) return this.mine();
    if (has(t, I.book)) return this.category();
    if (has(t, I.hello)) return this.menu();
    this.say(B.fallback, {
      buttons: [
        { id: "menu:book", title: B.menu.book },
        { id: "menu:prices", title: B.menu.prices },
        { id: "menu:admin", title: B.menu.adminShort },
      ],
    });
  }
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const duration = (m: number) => (m < 60 ? `${m} мин` : m % 60 ? `${Math.floor(m / 60)} ч ${m % 60} мин` : `${m / 60} ч`);
function todayMin() {
  const step = content.business.step;
  return Math.ceil((nowMinutes() + 60) / step) * step;
}
function dayWord(day: string) {
  if (day === dayKey(0)) return `сегодня, ${shortDay(day).split(", ")[1] ?? ""}`.trim();
  if (day === dayKey(1)) return `завтра, ${shortDay(day).split(", ")[1] ?? ""}`.trim();
  return longDay(day);
}
const vars = (b: Booking) => ({ service: serviceById(b.serviceId).title, master: masterById(b.masterId).name, day: dayWord(b.day), time: hm(b.start) });
const bookingButtons = (b: Booking, reminder: boolean): Opt[] => [
  ...(reminder ? [{ id: `bk:yes:${b.id}`, title: B.reminderYes }] : []),
  { id: `bk:resched:${b.id}`, title: B.reschedule },
  { id: `bk:cancel:${b.id}`, title: B.cancel },
];

/** Главная функция: действие клиента → новое состояние + ответы бота */
export function step(s: ChatState, input: Input): { state: ChatState; bot: Msg[] } {
  const ctx = new Ctx(s);
  if (input.kind === "remind") {
    ctx.remind();
    return ctx.done();
  }
  if (!s.msgs.some((m) => m.from === "me")) ctx.ev(fill(E.started, { name: content.business.clientName }));
  if (input.kind === "opt") {
    ctx.me(input.opt.title);
    ctx.option(input.opt.id);
  } else {
    const t = input.text.trim().slice(0, 300);
    if (!t) return ctx.done();
    ctx.me(t);
    ctx.freeText(t);
  }
  return ctx.done();
}

/** Ответ бота пришёл: добавляем его в ленту (вызывается чатом после «печатает…») */
export const append = (s: ChatState, m: Msg): ChatState => ({ ...s, msgs: [...s.msgs, m] });
