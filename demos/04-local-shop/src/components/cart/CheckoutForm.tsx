"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { shop } from "@/content";
import { formatPrice, isPhoneComplete } from "@/lib/format";
import { availableSlots, DAYS, dayLabel, totals, type Method } from "@/lib/order";
import Consent from "@/components/forms/Consent";
import Honeypot from "@/components/forms/Honeypot";
import PhoneInput from "@/components/forms/PhoneInput";
import ProductArt from "@/components/shop/ProductArt";
import QtyStepper from "./QtyStepper";
import { cart, useCart } from "./store";

const ERRORS: Record<string, string> = {
  rate_limited: "Слишком много попыток. Подождите пару минут и попробуйте снова.",
  slot_taken: "Этот интервал уже недоступен. Выберите другое время.",
  min_order: `Минимальный заказ — ${formatPrice(shop.delivery.minOrder)}.`,
  validation: "Проверьте поля формы.",
  server_error: "Не получилось отправить заказ. Попробуйте ещё раз.",
};

export default function CheckoutForm() {
  const router = useRouter();
  const lines = useCart();
  const [method, setMethod] = useState<Method>("delivery");
  const [day, setDay] = useState<number | null>(null);
  const [slot, setSlot] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [comment, setComment] = useState("");
  const [consent, setConsent] = useState(false);
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [sending, setSending] = useState(false);

  const t = totals(lines, method);
  if (t.rows.length === 0)
    return (
      <div className="mt-10 rounded-3xl border border-line bg-surface p-8 text-center">
        <p className="text-lg font-semibold">Корзина пуста</p>
        <p className="mt-2 text-muted">Выберите десерты в каталоге, и вернитесь сюда, чтобы указать время.</p>
        <Link href="/#catalog" className="btn-primary mt-6">Перейти в каталог</Link>
      </div>
    );

  // День по умолчанию — первый, где есть свободные интервалы (с учётом тортов под заказ)
  const firstDay = DAYS.find((d) => availableSlots(d, t.hasPreorder).length > 0) ?? 1;
  const activeDay = day !== null && availableSlots(day, t.hasPreorder).length > 0 ? day : firstDay;
  const slots = availableSlots(activeDay, t.hasPreorder);
  const activeSlot = slots.includes(slot) ? slot : "";

  async function submit(e: FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = "Укажите имя — минимум 2 буквы";
    if (!isPhoneComplete(phone)) next.phone = "Проверьте номер телефона";
    if (method === "delivery" && address.trim().length < 5) next.address = "Укажите адрес: улица, дом, квартира";
    if (!activeSlot) next.slot = "Выберите время получения";
    if (!consent) next.consent = "Нужно согласие на обработку данных";
    setErrors(next);
    setFormError("");
    if (Object.keys(next).length) return;
    if (t.belowMin) return setFormError(ERRORS.min_order);
    setSending(true);
    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: lines, name, phone, method, address, day: activeDay, slot: activeSlot, comment, consent, company: trap }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        sessionStorage.setItem("koritsa-last-order", JSON.stringify({ number: data.number, ...data.order }));
        cart.clear();
        router.push("/thanks");
        return;
      }
      setFormError(ERRORS[String(data.error)] ?? ERRORS.server_error);
    } catch {
      setFormError(ERRORS.server_error);
    }
    setSending(false);
  }

  const err = (k: string) => errors[k] && <p id={`${k}-err`} className="mt-1.5 text-sm text-[var(--danger)]">{errors[k]}</p>;
  const chip = (active: boolean) =>
    `min-h-12 rounded-2xl border px-4 text-[15px] font-medium transition-colors ${active ? "border-ink bg-ink text-bg" : "border-line bg-surface hover:bg-surface-2"}`;

  return (
    <form onSubmit={submit} noValidate className="relative mt-10 grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-start">
      <Honeypot value={trap} onChange={setTrap} />
      <div className="space-y-8">
        <fieldset>
          <legend className="label text-lg font-semibold">1. Как получить</legend>
          <div className="grid grid-cols-2 gap-2">
            {(["delivery", "pickup"] as const).map((m) => (
              <button key={m} type="button" aria-pressed={method === m} onClick={() => setMethod(m)} className={chip(method === m)}>
                {m === "delivery" ? "Доставка" : "Самовывоз"}
                <span className="block text-sm font-normal opacity-75">
                  {m === "delivery" ? (t.subtotal >= shop.delivery.freeFrom ? "бесплатно" : formatPrice(shop.delivery.fee)) : "бесплатно"}
                </span>
              </button>
            ))}
          </div>
          {method === "delivery" ? (
            <div className="mt-4">
              <label htmlFor="address" className="label">Адрес доставки</label>
              <input id="address" name="address" autoComplete="street-address" maxLength={200} value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Улица, дом, квартира, подъезд" aria-invalid={!!errors.address || undefined} aria-describedby={errors.address ? "address-err" : undefined} className="field" />
              {err("address")}
              <p className="mt-1.5 text-sm text-muted">{shop.delivery.zones}</p>
            </div>
          ) : (
            <p className="mt-4 rounded-2xl bg-surface-2 p-4 text-[15px]">{shop.contacts.address} · {shop.contacts.hours}</p>
          )}
        </fieldset>

        <fieldset>
          <legend className="label text-lg font-semibold">2. Когда</legend>
          <div className="grid grid-cols-3 gap-2">
            {DAYS.map((d) => {
              const free = availableSlots(d, t.hasPreorder).length > 0;
              return (
                <button key={d} type="button" disabled={!free} aria-pressed={activeDay === d} onClick={() => setDay(d)} className={`${chip(activeDay === d)} px-2 py-2 text-sm leading-tight`}>
                  {dayLabel(d)}
                </button>
              );
            })}
          </div>
          {t.hasPreorder && <p className="mt-2 text-sm text-muted">В корзине торт под заказ — готовим его с завтрашнего дня.</p>}
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Время получения">
            {slots.map((s) => (
              <button key={s} type="button" aria-pressed={activeSlot === s} onClick={() => setSlot(s)} className={`${chip(activeSlot === s)} tabular-nums`}>
                {s}
              </button>
            ))}
          </div>
          {err("slot")}
        </fieldset>

        <fieldset className="space-y-4">
          <legend className="label text-lg font-semibold">3. Контакты</legend>
          <div>
            <label htmlFor="name" className="label">Имя</label>
            <input id="name" name="name" autoComplete="given-name" maxLength={50} value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!errors.name || undefined} aria-describedby={errors.name ? "name-err" : undefined} className="field" />
            {err("name")}
          </div>
          <div>
            <label htmlFor="phone" className="label">Телефон (WhatsApp)</label>
            <PhoneInput id="phone" value={phone} onChange={setPhone} invalid={!!errors.phone} describedBy={errors.phone ? "phone-err" : undefined} />
            {err("phone")}
          </div>
          <div>
            <label htmlFor="comment" className="label">Комментарий (необязательно)</label>
            <textarea id="comment" name="comment" rows={2} maxLength={300} value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Например: надпись «С днём рождения, Айгерим!»" className="field resize-none" />
          </div>
        </fieldset>
      </div>

      <aside className="rounded-3xl border border-line bg-surface p-5 md:p-6 lg:sticky lg:top-24" aria-labelledby="summary-title">
        <h2 id="summary-title" className="text-lg font-semibold">Ваш заказ</h2>
        <ul className="mt-3 divide-y divide-line">
          {t.rows.map(({ product, qty }) => (
            <li key={product.id} className="flex items-center gap-3 py-3">
              <ProductArt product={product} className="size-14 shrink-0 rounded-xl bg-surface-2" />
              <div className="min-w-0 flex-1">
                <p className="text-[15px] font-semibold leading-snug">{product.name}</p>
                <p className="text-sm text-muted tabular-nums">{formatPrice(product.price * qty)}</p>
              </div>
              <QtyStepper id={product.id} qty={qty} name={product.name} small />
            </li>
          ))}
        </ul>
        <dl className="mt-3 space-y-1.5 border-t border-line pt-4 text-[15px]">
          <div className="flex justify-between"><dt className="text-muted">Товары</dt><dd className="tabular-nums">{formatPrice(t.subtotal)}</dd></div>
          <div className="flex justify-between">
            <dt className="text-muted">{method === "delivery" ? "Доставка" : "Самовывоз"}</dt>
            <dd className="tabular-nums">{t.delivery ? formatPrice(t.delivery) : <span className="text-[var(--good)]">бесплатно</span>}</dd>
          </div>
          {method === "delivery" && t.toFree > 0 && <p className="text-sm text-muted">Ещё {formatPrice(t.toFree)} — и доставка бесплатная</p>}
          <div className="flex justify-between pt-2 text-xl font-bold"><dt>Итого</dt><dd className="tabular-nums">{formatPrice(t.total)}</dd></div>
        </dl>
        <p className="mt-2 text-sm text-muted">Оплата при получении: картой, по QR или наличными.</p>
        <div className="mt-5">
          <Consent id="consent" checked={consent} onChange={setConsent} />
          {err("consent")}
        </div>
        {formError && <p role="alert" className="mt-4 rounded-2xl bg-accent-soft p-4 text-sm font-medium">{formError}</p>}
        <button type="submit" disabled={sending} className="btn-primary mt-5 min-h-14 w-full text-base">
          {sending ? "Отправляем…" : `Заказать на ${formatPrice(t.total)}`}
        </button>
        <p className="mt-3 text-center text-sm text-muted">Ответим за 2 часа: подтвердим заказ в WhatsApp</p>
      </aside>
    </form>
  );
}
