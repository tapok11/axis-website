"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, useSyncExternalStore, type CSSProperties, type FormEvent } from "react";
import Stepper, { Step } from "@/components/react-bits/Stepper/Stepper";
import { studio } from "@/content";
import { formatDuration, formatPrice, formatTime, isPhoneComplete } from "@/lib/format";
import { BOOKING_STORAGE_KEY, ERROR_TEXT, postJson, type BookingSummary } from "@/lib/booking";
import { HORIZON_DAYS, mastersFor, type Slot } from "@/lib/schedule";
import { addDaysYmd, todayYmd, ymdToLabelDate } from "@/lib/dates";
import { market } from "@/config/markets";
import PhoneInput from "@/components/forms/PhoneInput";
import Consent from "@/components/forms/Consent";
import Honeypot from "@/components/forms/Honeypot";

// Подписи дат: дата хранится как YYYY-MM-DD, показываем её «как есть» (UTC-полдень)
const weekday = new Intl.DateTimeFormat(market.locale, { weekday: "short", timeZone: "UTC" });
const dayNum = new Intl.DateTimeFormat(market.locale, { day: "numeric", timeZone: "UTC" });
const monthName = new Intl.DateTimeFormat(market.locale, { month: "short", timeZone: "UTC" });
const fullDate = new Intl.DateTimeFormat(market.locale, { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
const fullDateTz = new Intl.DateTimeFormat(market.locale, { weekday: "long", day: "numeric", month: "long", timeZone: market.timeZone });

/**
 * Онлайн-запись в 4 шага: услуга → мастер → время → контакты.
 * Свободные окна и запись — через сервер (/api/slots, /api/booking):
 * проверка, защита от двойной записи и уведомление владельцу происходят там.
 */
export default function BookingWizard() {
  const router = useRouter();
  const { services, categories, booking, ui } = studio;

  const [step, setStep] = useState(1);
  const [serviceId, setServiceId] = useState<string>();
  const [masterId, setMasterId] = useState<string>();
  const [dayIndex, setDayIndex] = useState(0);
  const [slot, setSlot] = useState<Slot>();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [sending, setSending] = useState(false);
  const [slots, setSlots] = useState<Slot[]>([]);
  const [slotsState, setSlotsState] = useState<"idle" | "loading" | "error">("idle");
  const [reload, setReload] = useState(0);
  // Пока человек сам не выбрал дату — перескакиваем на ближайший день со свободным временем
  const [dayTouched, setDayTouched] = useState(false);

  // Даты — по часовому поясу заведения, считаем только в браузере
  const hydrated = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const today = hydrated ? todayYmd() : "";
  const days = today ? Array.from({ length: HORIZON_DAYS }, (_, i) => addDaysYmd(today, i)) : [];

  // Предвыбор из ссылки: /booking?service=… или /booking?master=…
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const s = params.get("service");
    const m = params.get("master");
    if (s && services.some((x) => x.id === s)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- однократная синхронизация с адресной строкой
      setServiceId(s);
      setStep(2);
    } else if (m && studio.masters.some((x) => x.id === m)) {
      setMasterId(m);
    }
  }, [services]);

  const service = services.find((s) => s.id === serviceId);
  const masters = mastersFor(service);
  const day = days[dayIndex];
  const slotMaster = studio.masters.find((m) => m.id === slot?.masterId);

  // Загружаем свободные окна с сервера
  useEffect(() => {
    if (!service || !masterId || !day) return;
    const ctrl = new AbortController();
    const q = new URLSearchParams({ service: service.id, master: masterId, date: day });
    // eslint-disable-next-line react-hooks/set-state-in-effect -- индикатор загрузки внешних данных
    setSlotsState("loading");
    fetch(`/api/slots?${q}`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d: { slots: Slot[] }) => {
        if (!d.slots.length && !dayTouched && dayIndex < HORIZON_DAYS - 1) {
          setDayIndex((i) => i + 1);
          return;
        }
        setSlots(d.slots);
        setSlotsState("idle");
      })
      .catch((e) => {
        if (ctrl.signal.aborted) return;
        console.warn("slots", e);
        setSlots([]);
        setSlotsState("error");
      });
    return () => ctrl.abort();
  }, [service, masterId, day, reload, dayTouched, dayIndex]);

  // Если мастер выбран заранее (с карточки мастера), показываем только его услуги
  const preMaster = studio.masters.find((m) => m.id === masterId);
  const visibleServices = preMaster && step === 1 ? services.filter((s) => preMaster.categoryIds.includes(s.categoryId)) : services;

  function pickService(id: string) {
    setServiceId(id);
    setSlot(undefined);
    const s = services.find((x) => x.id === id);
    if (masterId && masterId !== "any") {
      const ok = studio.masters.find((m) => m.id === masterId)?.categoryIds.includes(s!.categoryId);
      setStep(ok ? 3 : 2);
      if (!ok) setMasterId(undefined);
    } else setStep(2);
  }

  function pickMaster(id: string) {
    setMasterId(id);
    setSlot(undefined);
    setStep(3);
  }

  function pickSlot(s: Slot) {
    setSlot(s);
    setStep(4);
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = "Укажите имя — минимум 2 буквы";
    if (!isPhoneComplete(phone)) next.phone = "Проверьте номер телефона";
    if (!consent) next.consent = "Нужно согласие на обработку данных";
    setErrors(next);
    setFormError("");
    if (Object.keys(next).length || !service || !slot || !masterId || !day) return;

    setSending(true);
    const { status, data } = await postJson("/api/booking", {
      serviceId: service.id,
      masterId,
      start: slot.start,
      date: day,
      name,
      phone,
      consent,
      company: trap,
    });
    setSending(false);

    if (status === 201) {
      const summary: BookingSummary = {
        serviceId: service.id,
        masterId: String(data.masterId ?? slot.masterId),
        start: String(data.start ?? slot.start),
        name: name.trim(),
      };
      sessionStorage.setItem(BOOKING_STORAGE_KEY, JSON.stringify(summary));
      router.push("/booking/thanks");
      return;
    }
    const code = String(data.error ?? "server_error");
    if (code === "slot_taken") {
      setSlot(undefined);
      setReload((n) => n + 1);
      setStep(3);
    }
    if (code === "validation" && data.fields) {
      const f = data.fields as Record<string, string>;
      setErrors({
        ...(f.name && { name: "Укажите имя — минимум 2 буквы" }),
        ...(f.phone && { phone: "Проверьте номер телефона" }),
        ...(f.consent && { consent: "Нужно согласие на обработку данных" }),
      });
    }
    setFormError(ERROR_TEXT[code] ?? ERROR_TEXT.server_error);
  }

  const canGo = (target: number) =>
    target === 1 || (target === 2 && !!service) || (target === 3 && !!service && !!masterId) || (target === 4 && !!slot);

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_340px] lg:items-start">
      <Stepper
        step={step}
        onStepChange={(n) => canGo(n) && setStep(n)}
        linear
        showFooter={false}
        theme={studio.vertical === "barber" ? "dark" : "light"}
        width="100%"
        radius={28}
        className="!w-full"
        contentClassName="pt-6"
        style={
          {
            "--stepper-frame": "var(--surface)",
            "--stepper-frame-edge": "var(--line)",
            "--stepper-well": "var(--surface-2)",
            "--stepper-tile": "var(--bg)",
            "--stepper-ink": "var(--ink)",
            "--stepper-solid": "var(--accent)",
            "--stepper-solid-ink": "var(--accent-ink)",
          } as CSSProperties
        }
      >
        {/* Шаг 1 — услуга */}
        <Step title={booking.steps[0].title} description={booking.steps[0].description}>
          <h2 className="h-display mb-6 text-4xl">Выберите услугу</h2>
          {categories.map((c) => {
            const list = visibleServices.filter((s) => s.categoryId === c.id);
            if (!list.length) return null;
            return (
              <fieldset key={c.id} className="mb-6">
                <legend className="eyebrow mb-3">{c.name}</legend>
                <div className="grid gap-2 sm:grid-cols-2">
                  {list.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => pickService(s.id)}
                      aria-pressed={serviceId === s.id}
                      className={`flex items-start justify-between gap-3 rounded-2xl border p-4 text-left transition-[border-color,background-color,transform] duration-200 active:scale-[0.98] ${
                        serviceId === s.id ? "border-accent bg-accent-soft" : "border-line bg-surface hover:border-ink/30"
                      }`}
                    >
                      <span>
                        <span className="block font-semibold">{s.name}</span>
                        <span className="mt-1 block text-sm text-muted">{formatDuration(s.durationMin)}</span>
                      </span>
                      <span className="shrink-0 text-sm font-semibold whitespace-nowrap">{formatPrice(s.priceFrom)}</span>
                    </button>
                  ))}
                </div>
              </fieldset>
            );
          })}
        </Step>

        {/* Шаг 2 — мастер */}
        <Step title={booking.steps[1].title} description={booking.steps[1].description}>
          <h2 className="h-display mb-6 text-4xl">Выберите мастера</h2>
          <div className="grid gap-2">
            <button
              type="button"
              onClick={() => pickMaster("any")}
              aria-pressed={masterId === "any"}
              className={`flex items-center gap-4 rounded-2xl border p-4 text-left transition-colors ${
                masterId === "any" ? "border-accent bg-accent-soft" : "border-line bg-surface hover:border-ink/30"
              }`}
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ink text-bg" aria-hidden="true">✦</span>
              <span>
                <span className="block font-semibold">{booking.anyMaster}</span>
                <span className="block text-sm text-muted">{booking.anyMasterNote}</span>
              </span>
            </button>
            {masters.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => pickMaster(m.id)}
                aria-pressed={masterId === m.id}
                className={`flex items-center gap-4 rounded-2xl border p-4 text-left transition-colors ${
                  masterId === m.id ? "border-accent bg-accent-soft" : "border-line bg-surface hover:border-ink/30"
                }`}
              >
                <span className="h-display grid h-12 w-12 shrink-0 place-items-center rounded-full bg-accent text-2xl text-accent-ink" aria-hidden="true">
                  {m.name[0]}
                </span>
                <span>
                  <span className="block font-semibold">{m.name}</span>
                  <span className="block text-sm text-muted">{m.role}</span>
                </span>
              </button>
            ))}
          </div>
          <BackButton onClick={() => setStep(1)} label={ui.back} />
        </Step>

        {/* Шаг 3 — дата и время */}
        <Step title={booking.steps[2].title} description={booking.steps[2].description}>
          <h2 className="h-display mb-6 text-4xl">Выберите дату и время</h2>
          <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2" role="listbox" aria-label="Дата">
            {days.map((ymd, i) => {
              const d = ymdToLabelDate(ymd);
              return (
              <button
                key={ymd}
                type="button"
                role="option"
                aria-selected={dayIndex === i}
                aria-label={fullDate.format(d)}
                onClick={() => {
                  setDayTouched(true);
                  setDayIndex(i);
                  setSlot(undefined);
                }}
                className={`flex w-16 shrink-0 flex-col items-center rounded-2xl border py-3 transition-colors ${
                  dayIndex === i ? "border-ink bg-ink text-bg" : "border-line bg-surface hover:border-ink/30"
                }`}
              >
                <span className="text-xs capitalize opacity-70">{i === 0 ? "сегодня" : weekday.format(d)}</span>
                <span className="text-xl font-semibold">{dayNum.format(d)}</span>
                <span className="text-xs opacity-70">{monthName.format(d)}</span>
              </button>
              );
            })}
          </div>

          <div className="mt-6">
            {formError && step === 3 && <p role="alert" className="mb-4 rounded-2xl bg-accent-soft p-4 text-sm font-medium">{formError}</p>}
            {day && <p className="mb-3 text-sm font-medium text-muted first-letter:uppercase">{fullDate.format(ymdToLabelDate(day))}</p>}
            {slotsState === "loading" ? (
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-5" aria-busy="true" aria-label="Загружаем свободное время">
                {Array.from({ length: 6 }, (_, i) => (
                  <span key={i} className="h-[46px] animate-pulse rounded-xl bg-surface-2" />
                ))}
              </div>
            ) : slotsState === "error" ? (
              <p className="rounded-2xl bg-surface-2 p-5 text-sm text-muted">
                Не удалось загрузить расписание.{" "}
                <button type="button" onClick={() => setReload((n) => n + 1)} className="font-semibold text-accent underline">Повторить</button>
              </p>
            ) : slots.length ? (
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                {slots.map((s) => (
                  <button
                    key={s.start}
                    type="button"
                    onClick={() => pickSlot(s)}
                    aria-pressed={slot?.start === s.start}
                    className={`rounded-xl border py-3 text-sm font-semibold tabular-nums transition-[transform,background-color,border-color] duration-150 hover:-translate-y-0.5 active:scale-95 ${
                      slot?.start === s.start ? "border-accent bg-accent text-accent-ink" : "border-line bg-surface hover:border-accent"
                    }`}
                  >
                    {formatTime(new Date(s.start))}
                  </button>
                ))}
              </div>
            ) : (
              <p className="rounded-2xl bg-surface-2 p-5 text-sm text-muted">{booking.noSlots}</p>
            )}
          </div>
          <BackButton onClick={() => setStep(2)} label={ui.back} />
        </Step>

        {/* Шаг 4 — контакты */}
        <Step title={booking.steps[3].title} description={booking.steps[3].description}>
          <h2 className="h-display mb-6 text-4xl">Как с вами связаться?</h2>
          <form onSubmit={submit} noValidate className="relative flex flex-col gap-5">
            <Honeypot value={trap} onChange={setTrap} />
            <div>
              <label htmlFor="b-name" className="label">{studio.leadForm.nameLabel}</label>
              <input
                id="b-name"
                autoComplete="given-name"
                maxLength={50}
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                aria-invalid={!!errors.name || undefined}
                aria-describedby={errors.name ? "b-name-err" : undefined}
                className="field"
              />
              {errors.name && <p id="b-name-err" className="mt-1.5 text-sm text-accent">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="b-phone" className="label">{studio.leadForm.phoneLabel}</label>
              <PhoneInput id="b-phone" value={phone} onChange={setPhone} invalid={!!errors.phone} describedBy={errors.phone ? "b-phone-err" : undefined} />
              {errors.phone && <p id="b-phone-err" className="mt-1.5 text-sm text-accent">{errors.phone}</p>}
            </div>
            <div>
              <Consent id="b-consent" checked={consent} onChange={setConsent} />
              {errors.consent && <p className="mt-1.5 text-sm text-accent">{errors.consent}</p>}
            </div>
            {formError && <p role="alert" className="rounded-2xl bg-accent-soft p-4 text-sm font-medium">{formError}</p>}
            <button type="submit" disabled={sending} className="btn-primary min-h-14 text-base disabled:opacity-60">
              {sending ? "Записываем…" : booking.submit}
            </button>
            <p className="text-sm text-muted">{booking.confirmPromise}</p>
          </form>
          <BackButton onClick={() => setStep(3)} label={ui.back} />
        </Step>
      </Stepper>

      {/* Итог записи */}
      <aside aria-label="Ваша запись" className="card sticky top-24 p-6">
        <p className="eyebrow mb-4">Ваша запись</p>
        <dl className="space-y-4 text-sm">
          <SummaryRow label="Услуга" value={service ? `${service.name} · ${formatDuration(service.durationMin)}` : "—"} />
          <SummaryRow
            label="Мастер"
            value={slotMaster ? slotMaster.name : masterId === "any" ? booking.anyMaster : preMaster?.name ?? "—"}
          />
          <SummaryRow label="Дата и время" value={slot ? `${fullDateTz.format(new Date(slot.start))}, ${formatTime(new Date(slot.start))}` : "—"} />
          <SummaryRow label="Стоимость" value={service ? formatPrice(service.priceFrom) : "—"} />
        </dl>
        <p className="mt-5 border-t border-line pt-4 text-xs leading-relaxed text-muted">{studio.contacts.address}. {studio.contacts.hours}.</p>
      </aside>
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-muted">{label}</dt>
      <dd className="mt-0.5 font-semibold first-letter:uppercase">{value}</dd>
    </div>
  );
}

function BackButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button type="button" onClick={onClick} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-ink">
      <span aria-hidden="true">←</span> {label}
    </button>
  );
}

const noopSubscribe = () => () => {};
