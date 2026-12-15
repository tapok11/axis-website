"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { site } from "@/content";
import { isPhoneComplete } from "@/lib/format";
import { ERROR_TEXT, postJson } from "@/lib/api";
import PhoneInput from "@/components/forms/PhoneInput";
import Consent from "@/components/forms/Consent";
import Honeypot from "@/components/forms/Honeypot";
import Reveal from "./Reveal";
import { MessengerButtons } from "./Messengers";
import { hasMessengers } from "@/lib/contacts";
import { useSlickPill } from "@/lib/useSlickPill";
import SlickPillIndicator from "./SlickPill";

/**
 * Заявка на проект. Проверка в браузере — для удобства;
 * настоящая проверка, антиспам и уведомление — на сервере (/api/lead).
 */
export default function LeadForm() {
  const { contact } = site;
  const router = useRouter();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [niche, setNiche] = useState("");
  const [comment, setComment] = useState("");
  const [consent, setConsent] = useState(false);
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [formError, setFormError] = useState("");
  const nicheIndex = contact.niches.indexOf(niche);
  const { containerRef: nicheBoxRef, indicatorRef: nichePillRef } = useSlickPill<HTMLDivElement>({ index: nicheIndex < 0 ? null : nicheIndex });

  async function submit(e: FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = "Укажите имя — минимум 2 буквы";
    if (!isPhoneComplete(phone)) next.phone = "Проверьте номер телефона";
    if (!consent) next.consent = "Нужно согласие на обработку данных";
    setErrors(next);
    setFormError("");
    if (Object.keys(next).length) return;
    setSending(true);
    const { status, data } = await postJson("/api/lead", { name, phone, niche, comment, consent, company: trap });
    setSending(false);
    if (status === 200 || status === 201) return router.push("/thanks");
    setFormError(ERROR_TEXT[String(data.error)] ?? ERROR_TEXT.server_error);
  }

  return (
    <section data-hide-sticky-cta id="contact" aria-labelledby="lead-title" className="section bg-surface">
      <div className="container-x grid gap-10 md:grid-cols-2 md:gap-16">
        <Reveal>
          <p className="eyebrow mb-4">Заявка</p>
          <h2 id="lead-title" className="h-section">{contact.title}</h2>
          <p className="mt-5 max-w-[42ch] text-lg leading-relaxed text-muted">{contact.text}</p>
          <p className="mt-8 inline-flex items-center gap-3 rounded-full bg-accent-soft px-5 py-3 text-sm font-semibold text-accent">
            <span className="relative flex size-2.5" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2.5 rounded-full bg-accent" />
            </span>
            {contact.responsePromise}
          </p>
          <MessengerButtons className="mt-8" />
          {hasMessengers && <p className="mt-4 text-sm text-muted">Удобнее без формы? Напишите в мессенджер, ответим там же.</p>}
        </Reveal>

        <form onSubmit={submit} noValidate className="relative flex flex-col gap-5 rounded-3xl border border-line bg-bg p-6 md:p-8">
          <Honeypot value={trap} onChange={setTrap} />
          <fieldset>
            <legend className="label">Ваша ниша</legend>
            <div ref={nicheBoxRef} className="relative flex flex-wrap gap-2">
              <SlickPillIndicator indicatorRef={nichePillRef} radius={999} />
              {contact.niches.map((n) => (
                <label key={n} className="relative z-[1] cursor-pointer">
                  <input type="radio" name="niche" value={n} checked={niche === n} onChange={() => setNiche(n)} className="peer sr-only" />
                  <span
                    data-slick-item
                    className="inline-block rounded-full border border-line px-4 py-2 text-sm transition-colors duration-300 hover:bg-surface-2 peer-checked:border-transparent peer-checked:text-accent peer-checked:hover:bg-transparent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent"
                  >
                    {n}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <div>
            <label htmlFor="lead-name" className="label">Как к вам обращаться</label>
            <input
              id="lead-name"
              name="name"
              autoComplete="given-name"
              required
              maxLength={50}
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={!!errors.name || undefined}
              aria-describedby={errors.name ? "lead-name-err" : undefined}
              className="field"
            />
            {errors.name && <p id="lead-name-err" className="mt-1.5 text-sm text-[var(--danger)]">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="lead-phone" className="label">Телефон (WhatsApp)</label>
            <PhoneInput id="lead-phone" value={phone} onChange={setPhone} invalid={!!errors.phone} describedBy={errors.phone ? "lead-phone-err" : undefined} />
            {errors.phone && <p id="lead-phone-err" className="mt-1.5 text-sm text-[var(--danger)]">{errors.phone}</p>}
          </div>
          <div>
            <label htmlFor="lead-comment" className="label">Что хотите получить (необязательно)</label>
            <textarea id="lead-comment" name="comment" rows={3} maxLength={500} value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Например: онлайн-запись для салона на 4 мастера" className="field resize-none" />
          </div>
          <div>
            <Consent id="lead-consent" checked={consent} onChange={setConsent} />
            {errors.consent && <p className="mt-1.5 text-sm text-[var(--danger)]">{errors.consent}</p>}
          </div>
          {formError && <p role="alert" className="rounded-2xl bg-accent-soft p-4 text-sm font-medium">{formError}</p>}
          <button type="submit" disabled={sending} className="btn-primary min-h-14 text-base disabled:opacity-60">
            {sending ? "Отправляем…" : contact.submit}
          </button>
          <p className="text-center text-sm text-muted">{contact.responsePromise} в рабочее время</p>
        </form>
      </div>
    </section>
  );
}
